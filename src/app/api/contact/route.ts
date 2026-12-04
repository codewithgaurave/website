import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongoose';
import Lead from '@/models/Lead';
import nodemailer from 'nodemailer';

const BACKEND_API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '') || 'https://api.zomocook.in';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      phone,
      email,
      sourceType,
      sourceUrl,
      city,
      stateCity,
      address,
      message,
      notes,
      queryCategory,
      profession,
      investmentLimit,
      reason,
      details
    } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, message: 'Name and Phone are required fields.' },
        { status: 400 }
      );
    }

    const safeEmail = email || `${String(phone).replace(/\D/g, '')}@zomocook.in`;
    const resolvedCity = city || stateCity || '';

    // Build structured message for Admin Panel -> Query History
    const msgLines: string[] = [];
    msgLines.push(`📌 Source: ${sourceType || 'General Contact'}`);
    if (queryCategory) msgLines.push(`📂 Query Category: ${queryCategory}`);
    if (profession) msgLines.push(`💼 Profession: ${profession}`);
    if (investmentLimit) msgLines.push(`💰 Investment Limit: ${investmentLimit}`);
    if (resolvedCity) msgLines.push(`📍 Location: ${resolvedCity}`);
    if (address) msgLines.push(`🏠 Address: ${address}`);
    if (reason) msgLines.push(`📝 Reason: ${reason}`);
    if (notes) msgLines.push(`📝 Notes: ${notes}`);
    if (message) msgLines.push(`💬 Message:\n${message}`);
    if (sourceUrl) msgLines.push(`🔗 Page: ${sourceUrl}`);

    const formattedMessage = msgLines.join('\n');

    let savedToBackend = false;

    // 1. Primary: Send directly to ZomoCook Backend (/api/queries) so it appears in Admin Panel -> Query History
    try {
      const backendRes = await fetch(`${BACKEND_API_URL}/api/queries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(name).trim(),
          phone: String(phone).trim(),
          email: safeEmail,
          message: formattedMessage,
          category: 'Customer',
          status: 'New'
        })
      });
      const backendJson = await backendRes.json();
      if (backendRes.ok && backendJson?.success) {
        savedToBackend = true;
      } else {
        console.error('Backend /api/queries response:', backendJson);
      }
    } catch (backendErr) {
      console.error('Error sending to backend /api/queries:', backendErr);
    }

    // 2. Secondary: Local MongoDB Lead backup (non-blocking)
    try {
      await connectToDatabase();
      await Lead.create({
        name,
        phone,
        email: safeEmail,
        sourceType: sourceType || 'General Contact',
        sourceUrl: sourceUrl || 'Unknown',
        city: resolvedCity,
        address: address || '',
        message: formattedMessage,
        details: details || null
      });
    } catch (dbErr) {
      console.warn('Local Lead backup skipped/failed:', dbErr);
    }

    // 3. Nodemailer Email Notification to Admin (non-blocking)
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT) || 465,
        secure: true,
        auth: {
          user: process.env.SMTP_USER || 'zomocookhelp@gmail.com',
          pass: process.env.SMTP_PASS || 'password'
        }
      });

      await transporter.sendMail({
        from: process.env.SMTP_USER || '"Zomocook Leads" <zomocookhelp@gmail.com>',
        to: process.env.ADMIN_EMAIL || 'zomocookhelp@gmail.com',
        subject: `New Query: ${sourceType || queryCategory || 'General Entry'}`,
        html: `
          <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
            <div style="max-w: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden;">
              <div style="background-color: #024a9d; color: white; padding: 20px; text-align: center;">
                <h2 style="margin: 0;">New Zomocook Query / Lead</h2>
              </div>
              <div style="padding: 24px;">
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>Email:</strong> ${safeEmail}</p>
                <pre style="background:#f8fafc;padding:12px;border-radius:6px;white-space:pre-wrap;font-family:inherit;">${formattedMessage}</pre>
              </div>
            </div>
          </div>
        `
      });
    } catch (emailError) {
      console.error('Error sending email notification:', emailError);
    }

    if (!savedToBackend) {
      return NextResponse.json(
        { success: false, message: 'Could not save query to server. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Query submitted and synced to Admin Panel successfully!'
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('API Contact Error:', error);
    const errMsg = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json(
      { success: false, message: errMsg },
      { status: 500 }
    );
  }
}
