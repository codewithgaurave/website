import { NextResponse } from 'next/server';

const getCashfreeConfig = () => {
  const envRaw = (process.env.CASHFREE_ENV || 'PRODUCTION').toUpperCase();
  const isProd = envRaw === 'PROD' || envRaw === 'PRODUCTION';
  return {
    baseUrl: isProd ? 'https://api.cashfree.com/pg' : 'https://sandbox.cashfree.com/pg',
    envMode: isProd ? 'PRODUCTION' : 'SANDBOX',
    headers: {
      'Content-Type': 'application/json',
      'x-api-version': process.env.CASHFREE_API_VERSION || '2023-08-01',
      'x-client-id': process.env.CASHFREE_APP_ID || '182270724446849f01322008e4072281',
      'x-client-secret': process.env.CASHFREE_SECRET_KEY || '08a4432d47c63df7a8e0b26615ab303d96336ad1',
    },
  };
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, orderId, amount, customerName, customerPhone, size, qty } = body;
    const cf = getCashfreeConfig();

    if (action === 'verify') {
      if (!orderId) {
        return NextResponse.json({ success: false, message: 'orderId is required' }, { status: 400 });
      }
      const res = await fetch(`${cf.baseUrl}/orders/${encodeURIComponent(orderId)}`, {
        method: 'GET',
        headers: cf.headers,
      });
      const data = await res.json().catch(() => ({}));
      const isPaid = String(data.order_status || '').toUpperCase() === 'PAID';
      return NextResponse.json({
        success: true,
        paid: isPaid,
        orderStatus: data.order_status || 'UNKNOWN',
        orderAmount: data.order_amount,
      });
    }

    const numericAmount = Number(amount || 0);
    const cleanedPhone = String(customerPhone || '').replace(/\D/g, '').slice(-10);
    if (!numericAmount || numericAmount <= 0 || cleanedPhone.length !== 10 || !customerName) {
      return NextResponse.json(
        { success: false, message: 'Valid name, 10-digit mobile, and amount are required.' },
        { status: 400 }
      );
    }

    const generatedOrderId = `zck_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const origin =
      process.env.NEXT_PUBLIC_SITE_URL ||
      'https://www.zomocook.com';

    const orderPayload = {
      order_id: generatedOrderId,
      order_amount: numericAmount,
      order_currency: 'INR',
      customer_details: {
        customer_id: `zck_${cleanedPhone}`,
        customer_name: String(customerName).trim(),
        customer_phone: cleanedPhone,
        customer_email: `${cleanedPhone}@zomocook.in`,
      },
      order_meta: {
        return_url: `${origin}/chef-kit?order_id={order_id}`,
      },
      order_note: `Zomocook Chef Kit (${qty || 1}x, Size: ${size || 'M'})`,
    };

    const cfRes = await fetch(`${cf.baseUrl}/orders`, {
      method: 'POST',
      headers: cf.headers,
      body: JSON.stringify(orderPayload),
    });
    const cfData = await cfRes.json().catch(() => ({}));

    if (!cfRes.ok || !cfData.payment_session_id) {
      return NextResponse.json(
        {
          success: false,
          message: cfData.message || 'Failed to initiate Cashfree payment session.',
          details: cfData,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      orderId: cfData.order_id,
      paymentSessionId: cfData.payment_session_id,
      environment: cf.envMode,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Payment order error';
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
