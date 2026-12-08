import { NextResponse } from 'next/server';
import { sendAdminNotificationEmail } from '@/lib/mailer';

function esc(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const SERVICE_LABELS: Record<string, string> = {
  commercial: 'Hotel / Restaurant / Commercial Staff',
  hotel: 'Hotel / Restaurant / Commercial Staff',
  homecook: 'Home Cook / Domestic Maid',
  home: 'Home Cook / Domestic Maid',
  daily: 'Daily Basis Staff',
  party: 'Party / Event Chef',
};

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const refCode = esc(body.refCode || 'N/A');
    const rawType = String(body.serviceType || body.jobCategory || body.bookingType || 'commercial').toLowerCase();
    const serviceLabel = SERVICE_LABELS[rawType] || esc(rawType);
    const customerName = esc(body.name || body.contactName || 'Customer');
    const phone = esc(body.phone || body.contactPhone || 'N/A');
    const email = esc(body.email || body.contactEmail || '');
    const city = esc(body.city || '');
    const address = esc(body.address || body.outletAddress || body.venueAddress || '');
    const outletName = esc(body.outletName || '');
    const message = esc(body.message || '');
    const sourceUrl = esc(body.sourceUrl || '');
    const staffList = Array.isArray(body.staffRequirements)
      ? body.staffRequirements
      : Array.isArray(body.staffList)
      ? body.staffList
      : [];
    const pricing = body.pricing || {};

    const staffRowsHtml = staffList.length
      ? staffList
          .map((item: any, idx: number) => {
            const role = esc(item.role || item.category || 'Staff');
            const count = esc(item.count || item.noOfStaff || 1);
            const salary = item.salary ? ` | Salary/Rate: ${esc(item.salary)}` : item.ratePerDay ? ` | Rate/Day: ₹${esc(item.ratePerDay)}` : '';
            const days = item.days ? ` | Days: ${esc(item.days)}` : '';
            const extra = item.experience ? ` | Exp: ${esc(item.experience)}` : item.duration ? ` | Duration: ${esc(item.duration)}` : '';
            return `<tr>
              <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;font-size:13px;">${idx + 1}. <strong>${role}</strong> × ${count}${salary}${days}${extra}</td>
            </tr>`;
          })
          .join('')
      : '<tr><td style="padding:8px 10px;font-size:13px;color:#64748b;">No itemized staff list provided.</td></tr>';

    const totalAmount = Number(pricing.totalAmount || pricing.total || 0);
    const advanceAmount = Number(pricing.advancePayable || pricing.advance || 0);

    const html = `
      <div style="font-family: Arial, sans-serif; background-color: #f4f6f9; padding: 20px;">
        <div style="max-w: 640px; margin: 0 auto; background: #ffffff; border-radius: 10px; overflow: hidden; border: 1px solid #e2e8f0;">
          <div style="background: linear-gradient(135deg, #0b2d56, #15549a); color: #ffffff; padding: 20px 24px;">
            <p style="margin: 0 0 4px; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; opacity: 0.85;">New Website Hiring Submission</p>
            <h2 style="margin: 0; font-size: 20px;">${serviceLabel}</h2>
            <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.9;">Ref ID: <strong>${refCode}</strong></p>
          </div>

          <div style="padding: 22px 24px; color: #1e293b;">
            <h3 style="margin: 0 0 10px; font-size: 14px; color: #0f172a; text-transform: uppercase;">Customer Details</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 13px;">
              <tr><td style="padding: 5px 0; color: #64748b; width: 130px;">Name:</td><td style="padding: 5px 0;"><strong>${customerName}</strong></td></tr>
              <tr><td style="padding: 5px 0; color: #64748b;">Phone:</td><td style="padding: 5px 0;"><strong>${phone}</strong></td></tr>
              ${email ? `<tr><td style="padding: 5px 0; color: #64748b;">Email:</td><td style="padding: 5px 0;">${email}</td></tr>` : ''}
              ${city ? `<tr><td style="padding: 5px 0; color: #64748b;">City:</td><td style="padding: 5px 0;">${city}</td></tr>` : ''}
              ${outletName ? `<tr><td style="padding: 5px 0; color: #64748b;">Outlet / Home:</td><td style="padding: 5px 0;">${outletName}</td></tr>` : ''}
              ${address ? `<tr><td style="padding: 5px 0; color: #64748b;">Address:</td><td style="padding: 5px 0;">${address}</td></tr>` : ''}
            </table>

            <h3 style="margin: 0 0 8px; font-size: 14px; color: #0f172a; text-transform: uppercase;">Requirement Details</h3>
            <table style="width: 100%; border-collapse: collapse; background: #f8fafc; border-radius: 6px; margin-bottom: 16px;">
              ${staffRowsHtml}
            </table>

            ${
              totalAmount > 0
                ? `<div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 6px; padding: 12px 14px; margin-bottom: 16px; font-size: 13px;">
                    <strong>Total Estimate:</strong> ₹${totalAmount.toLocaleString('en-IN')}
                    ${advanceAmount > 0 ? ` &nbsp;|&nbsp; <strong>Advance Payable:</strong> ₹${advanceAmount.toLocaleString('en-IN')}` : ''}
                  </div>`
                : ''
            }

            ${
              message
                ? `<div style="background: #f8fafc; border-left: 3px solid #15549a; padding: 10px 12px; font-size: 13px; margin-bottom: 16px; white-space: pre-wrap;"><strong>Notes:</strong>\n${message}</div>`
                : ''
            }

            <p style="margin: 14px 0 0; font-size: 11px; color: #64748b;">
              Saved in Admin Panel (Jobs / Bookings). ${sourceUrl ? `Submitted from: ${sourceUrl}` : ''}
            </p>
          </div>
        </div>
      </div>
    `;

    await sendAdminNotificationEmail({
      subject: `New Hiring Request [${refCode}] - ${serviceLabel} (${customerName})`,
      replyTo: email || undefined,
      html,
    });

    return NextResponse.json({ success: true, message: 'Notification email sent' });
  } catch (error: any) {
    console.error('Error in /api/notify-hiring:', error);
    return NextResponse.json(
      { success: false, message: error?.message || 'Failed to send email notification' },
      { status: 500 }
    );
  }
}
