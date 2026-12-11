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
  totalAmount: number;
  installments?: number;
}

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

    const orderNumber = `AB-${Date.now().toString().slice(-6)}`;
    const cleanCpf = body.customer.cpf.replace(/\D/g, "");
    const nameParts = body.customer.fullName.trim().split(" ");
    const firstName = nameParts[0] || "Cliente";
    const lastName = nameParts.slice(1).join(" ") || "Amei Beauty";

    // Se a chave do Mercado Pago ainda não estiver configurada na Vercel,
    // retorna um retorno estruturado de homologação para não travar os testes.
    if (!accessToken) {
      return NextResponse.json({
        success: true,
        mode: "sandbox_fallback",
        orderCode: `#${orderNumber}`,
        status: "pending",
        affiliateRef: body.affiliateRef || null,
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
          transaction_amount: Number(body.totalAmount.toFixed(2)),
          description: `Pedido #${orderNumber} - Amei Beauty`,
          payment_method_id: "pix",
          external_reference: orderNumber,
          metadata: {
            affiliate_ref: body.affiliateRef || "",
            coupon: body.coupon || "",
            shipping_cep: body.shipping.cep,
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

    // Fluxo Cartão de Crédito (gera preferência segura de checkout pro/transparente)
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
              unit_price: Number(body.totalAmount.toFixed(2)),
            },
          ],
          payer: {
            name: firstName,
            surname: lastName,
            email: body.customer.email,
          },
          payment_methods: {
            installments: body.installments || 3,
          },
          metadata: {
            affiliate_ref: body.affiliateRef || "",
            coupon: body.coupon || "",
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
