const ASAAS_API_URL =
  process.env.ASAAS_SANDBOX === "true"
    ? "https://sandbox.asaas.com/api/v3"
    : "https://api.asaas.com/v3";

const ASAAS_API_KEY = process.env.ASAAS_API_KEY || "";

export async function getOrCreateAsaasCustomer(data: {
  name: string;
  email: string;
  cpfCnpj: string;
  phone?: string;
}): Promise<string> {
  const searchRes = await fetch(`${ASAAS_API_URL}/customers?cpfCnpj=${data.cpfCnpj}`, {
    headers: { access_token: ASAAS_API_KEY },
  });
  const searchJson = await searchRes.json();

  if (searchJson.data && searchJson.data.length > 0) {
    return searchJson.data[0].id;
  }

  const createRes = await fetch(`${ASAAS_API_URL}/customers`, {
    method: "POST",
    headers: { "Content-Type": "application/json", access_token: ASAAS_API_KEY },
    body: JSON.stringify(data),
  });

  const created = await createRes.json();
  if (!createRes.ok) {
    throw new Error(created.errors?.[0]?.description || "Erro ao registrar cliente no Asaas");
  }

  return created.id;
}

export async function createAsaasPixPayment(params: {
  customerId: string;
  value: number;
  orderNumber: string;
}) {
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 1);
  const dueDateStr = dueDate.toISOString().split("T")[0];

  const paymentRes = await fetch(`${ASAAS_API_URL}/payments`, {
    method: "POST",
    headers: { "Content-Type": "application/json", access_token: ASAAS_API_KEY },
    body: JSON.stringify({
      customer: params.customerId,
      billingType: "PIX",
      value: params.value,
      dueDate: dueDateStr,
      externalReference: params.orderNumber,
      description: `Pedido ${params.orderNumber} - Amei Beauty`,
    }),
  });

  const payment = await paymentRes.json();
  if (!paymentRes.ok) {
    throw new Error(payment.errors?.[0]?.description || "Erro ao gerar cobrança Pix");
  }

  const qrRes = await fetch(`${ASAAS_API_URL}/payments/${payment.id}/pixQrCode`, {
    headers: { access_token: ASAAS_API_KEY },
  });
  const qrData = await qrRes.json();

  return {
    asaasPaymentId: payment.id as string,
    encodedImage: qrData.encodedImage as string,
    payload: qrData.payload as string,
  };
}
