import { NextResponse, after } from 'next/server';
import connectToDatabase from '@/lib/mongoose';
import Lead from '@/models/Lead';
import { sendAdminNotificationEmail, sendCustomerEmail } from '@/lib/mailer';
import { sendOmixoWhatsAppTemplate } from '@/lib/whatsapp';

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
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const backendRes = await fetch(`${BACKEND_API_URL}/api/queries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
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
    } finally {
      clearTimeout(timer);
    }

    // 2 & 3. Run secondary local MongoDB backup & Nodemailer emails in background after response
    const rawCustomerEmail = String(email || '').trim();
    const isValidCustomerEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawCustomerEmail);

    after(async () => {
      if (process.env.MONGODB_URI) {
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
      }

      try {
        const tasks: Promise<unknown>[] = [
          sendAdminNotificationEmail({
            subject: `New Query: ${sourceType || queryCategory || 'General Entry'}`,
            replyTo: isValidCustomerEmail ? rawCustomerEmail : undefined,
            html: `
            <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
              <div style="max-w: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden;">
                <div style="background-color: #024a9d; color: white; padding: 20px; text-align: center;">
                  <h2 style="margin: 0;">New Zomocook Query / Lead</h2>
                </div>
                <div style="padding: 24px;">
                  <p><strong>Name:</strong> ${name}</p>
                  <p><strong>Phone:</strong> ${phone}</p>
                  <p><strong>Email:</strong> ${isValidCustomerEmail ? rawCustomerEmail : 'Not Provided'}</p>
                  <pre style="background:#f8fafc;padding:12px;border-radius:6px;white-space:pre-wrap;font-family:inherit;">${formattedMessage}</pre>
                </div>
              </div>
            </div>
          `
          }),
        ];

        if (isValidCustomerEmail) {
          tasks.push(
            sendCustomerEmail({
              to: rawCustomerEmail,
              subject: `We've Received Your Enquiry | ZomoCook`,
              html: `
                <div style="font-family: Arial, sans-serif; background-color: #f4f6f9; padding: 20px;">
                  <div style="max-w: 600px; margin: 0 auto; background: #ffffff; border-radius: 10px; overflow: hidden; border: 1px solid #e2e8f0;">
                    <div style="background: linear-gradient(135deg, #0b2d56, #15549a); color: #ffffff; padding: 22px 24px;">
                      <h2 style="margin: 0; font-size: 20px;">Thank You for Contacting ZomoCook!</h2>
                      <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.9;">Enquiry Type: ${sourceType || queryCategory || 'General Enquiry'}</p>
                    </div>
                    <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.65;">
                      <p style="margin: 0 0 12px;">Hi <strong>${name}</strong>,</p>
                      <p style="margin: 0 0 14px;">We have received your request and our team will get back to you shortly on <strong>${phone}</strong>.</p>
                      <p style="margin: 0 0 16px; color: #475569;">For urgent support, reach us at <strong>+91 95198 08734</strong> or <a href="mailto:support@zomocook.com" style="color: #15549a;">support@zomocook.com</a>.</p>
                      <p style="margin: 0; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 12px;">
                        ZomoCook – Your Own Cook OPC Private Limited
                      </p>
                    </div>
                  </div>
                </div>
              `
            })
          );
        }

        const lowerSrc = String(sourceType || queryCategory || '').toLowerCase();
        if (lowerSrc.includes('join as hospitality staff')) {
          tasks.push(
            sendOmixoWhatsAppTemplate({
              to: String(phone),
              template: 'app_download1stcomapin_util_v2',
              lang: 'hi',
              variables: [String(name).trim()],
              mediaUrl: 'https://zomocook.com/logo.jpeg',
            })
          );
        } else if (
          !lowerSrc.includes('account deletion') &&
          !lowerSrc.includes('profile report')
        ) {
          tasks.push(
            sendOmixoWhatsAppTemplate({
              to: String(phone),
              template: 'zomocook_alert',
              lang: 'en',
              variables: [],
            })
          );
        }

        await Promise.allSettled(tasks);
      } catch (emailError) {
        console.error('Error sending email notification:', emailError);
      }
    });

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
