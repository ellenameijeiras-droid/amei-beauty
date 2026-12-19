import { NextResponse } from "next/server";

interface CartItemPayload {
  variantId: string;
  productSlug: string;
  productName: string;
  variantName: string;
  pricePix: number;
  priceCard: number;
  quantity: number;
}

interface CheckoutPayload {
  customer: {
    fullName: string;
    email: string;
    cpf: string;
    phone: string;
  };
  shipping: {
    cep: string;
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    cityState: string;
    cost: number;
  };
  items: CartItemPayload[];
  paymentMethod: "pix" | "card";
  coupon?: string | null;
  affiliateRef?: string;
  totalAmount?: number;
  installments?: number;
}

type CouponConfig = {
  discountPercent?: number;
  discountFixed?: number;
  minOrder?: number;
  maxDiscount?: number;
};

const VALID_COUPONS: Record<string, CouponConfig> = {
  BEMVINDO: { discountPercent: 10, minOrder: 199, maxDiscount: 60 },
  ROTINA10: { discountPercent: 10, minOrder: 199, maxDiscount: 60 },
  AMEI10: { discountPercent: 10, minOrder: 199, maxDiscount: 60 },
  VIP15: { discountPercent: 15, minOrder: 399, maxDiscount: 90 },
  AMEI30: { discountFixed: 30, minOrder: 299 },
  AMEI50: { discountFixed: 50, minOrder: 499 },
  AMEI100: { discountFixed: 100, minOrder: 999 },
};

const FREE_SHIPPING_THRESHOLD = 299;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CheckoutPayload;
    const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;

    if (!body.items || body.items.length === 0) {
      return NextResponse.json(
        { error: "Carrinho vazio." },
        { status: 400 }
      );
    }

    // 1. Recalcula subtotal no servidor e valida quantidades/valores básicos
    let serverSubtotal = 0;
    for (const item of body.items) {
      const qty = Math.max(0, Math.floor(Number(item.quantity) || 0));
      const unitPrice = Number(
        body.paymentMethod === "pix" ? item.pricePix : item.priceCard
      );

      if (qty <= 0 || !Number.isFinite(unitPrice) || unitPrice <= 0) {
        return NextResponse.json(
          { error: "Item inválido no carrinho." },
          { status: 400 }
        );
      }

      serverSubtotal += unitPrice * qty;
    }

    // 2. Valida cupom no servidor (valor mínimo + teto máximo)
    let appliedCoupon: string | null = null;
    let serverDiscount = 0;

    if (body.coupon) {
      const code = body.coupon.trim().toUpperCase();
      const config = VALID_COUPONS[code];

      if (!config) {
        return NextResponse.json(
          { error: "Cupom inválido ou expirado." },
          { status: 400 }
        );
      }

      if (config.minOrder && serverSubtotal < config.minOrder) {
        return NextResponse.json(
          {
            error: `O cupom ${code} exige pedido mínimo de R$ ${config.minOrder
              .toFixed(2)
              .replace(".", ",")}.`,
          },
          { status: 400 }
        );
      }

      appliedCoupon = code;
      if (config.discountFixed) {
        serverDiscount = config.discountFixed;
      } else if (config.discountPercent) {
        serverDiscount = (serverSubtotal * config.discountPercent) / 100;
      }

      if (config.maxDiscount) {
        serverDiscount = Math.min(serverDiscount, config.maxDiscount);
      }
    }

    // 3. Recalcula frete e total final no servidor (ignora totalAmount do cliente)
    const cleanCep = (body.shipping?.cep || "").replace(/\D/g, "");
    const serverShippingCost =
      serverSubtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : cleanCep.length === 8
        ? 18.9
        : 22.9;

    const serverTotal = Math.max(
      0,
      Number((serverSubtotal - serverDiscount + serverShippingCost).toFixed(2))
    );

    const safeInstallments = Math.min(
      3,
      Math.max(1, Number(body.installments) || 3)
    );

    const orderNumber = `AB-${Date.now().toString().slice(-6)}`;
    const cleanCpf = (body.customer?.cpf || "").replace(/\D/g, "");
    const nameParts = (body.customer?.fullName || "").trim().split(" ");
    const firstName = nameParts[0] || "Cliente";
    const lastName = nameParts.slice(1).join(" ") || "Amei Beauty";

    // Fallback de homologação caso MERCADOPAGO_ACCESS_TOKEN não esteja na Vercel
    if (!accessToken) {
      return NextResponse.json({
        success: true,
        mode: "sandbox_fallback",
        orderCode: `#${orderNumber}`,
        status: "pending",
        affiliateRef: body.affiliateRef || null,
        totalAmount: serverTotal,
        discountAmount: Number(serverDiscount.toFixed(2)),
        shippingCost: serverShippingCost,
        pix:
          body.paymentMethod === "pix"
            ? {
                qrCodeBase64: null,
                copyPaste:
                  "00020126580014BR.GOV.BCB.PIX0136ameibeauty-pagamentos@ameibeauty.com.br5204000053039865802BR5913AMEI BEAUTY6014BELO HORIZONTE62070503***6304A1B2",
              }
            : null,
        message:
          "Pedido criado! Adicione MERCADOPAGO_ACCESS_TOKEN na Vercel para gerar QR Codes Pix reais.",
      });
    }

    // Criação oficial de pagamento Pix via API v1 do Mercado Pago
    if (body.paymentMethod === "pix") {
      const mpResponse = await fetch("https://api.mercadopago.com/v1/payments", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
          "X-Idempotency-Key": `${orderNumber}-${Date.now()}`,
        },
        body: JSON.stringify({
          transaction_amount: serverTotal,
          description: `Pedido #${orderNumber} - Amei Beauty`,
          payment_method_id: "pix",
          external_reference: orderNumber,
          metadata: {
            affiliate_ref: body.affiliateRef || "",
            coupon: appliedCoupon || "",
            discount_amount: Number(serverDiscount.toFixed(2)),
            shipping_cost: serverShippingCost,
            shipping_cep: cleanCep,
          },
          payer: {
            email: body.customer.email,
            first_name: firstName,
            last_name: lastName,
            identification: {
              type: "CPF",
              number: cleanCpf || "00000000000",
            },
          },
        }),
      });

      const mpData = await mpResponse.json();

      if (!mpResponse.ok) {
        return NextResponse.json(
          {
            error:
              mpData?.message ||
              "Erro ao gerar cobrança Pix no Mercado Pago.",
            details: mpData,
          },
          { status: 400 }
        );
      }

      const transactionData =
        mpData?.point_of_interaction?.transaction_data || {};

      return NextResponse.json({
        success: true,
        mode: "live",
        orderCode: `#${orderNumber}`,
        paymentId: mpData.id,
        status: mpData.status,
        affiliateRef: body.affiliateRef || null,
        pix: {
          qrCodeBase64: transactionData.qr_code_base64 || null,
          copyPaste: transactionData.qr_code || "",
          ticketUrl: transactionData.ticket_url || null,
        },
      });
    }

    // Fluxo Cartão de Crédito
    const prefResponse = await fetch(
      "https://api.mercadopago.com/checkout/preferences",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          external_reference: orderNumber,
          items: [
            {
              title: `Pedido #${orderNumber} - Amei Beauty`,
              quantity: 1,
              currency_id: "BRL",
              unit_price: serverTotal,
            },
          ],
          payer: {
            name: firstName,
            surname: lastName,
            email: body.customer.email,
          },
          payment_methods: {
            installments: safeInstallments,
          },
          metadata: {
            affiliate_ref: body.affiliateRef || "",
            coupon: appliedCoupon || "",
            discount_amount: Number(serverDiscount.toFixed(2)),
            shipping_cost: serverShippingCost,
          },
        }),
      }
    );

    const prefData = await prefResponse.json();

    if (!prefResponse.ok) {
      return NextResponse.json(
        { error: "Erro ao iniciar pagamento com cartão.", details: prefData },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      mode: "live",
      orderCode: `#${orderNumber}`,
      checkoutUrl: prefData.init_point,
    });
  } catch (err) {
    console.error("Erro no checkout:", err);
    return NextResponse.json(
      { error: "Falha interna ao processar o checkout." },
      { status: 500 }
    );
  }
}
