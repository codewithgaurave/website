import { NextResponse, after } from 'next/server';
import { sendAdminNotificationEmail, sendCustomerEmail } from '@/lib/mailer';
import { sendOmixoWhatsAppTemplate } from '@/lib/whatsapp';

function esc(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function row(label: string, value: unknown): string {
  if (value === null || value === undefined || value === '' || value === false) return '';
  return `<tr>
    <td style="padding:7px 10px;border-bottom:1px solid #e2e8f0;color:#64748b;width:165px;vertical-align:top;font-size:13px;">${esc(label)}</td>
    <td style="padding:7px 10px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-weight:600;font-size:13px;">${esc(value)}</td>
  </tr>`;
}

function moneyRow(label: string, amount: unknown): string {
  const num = Number(amount);
  if (!num || isNaN(num)) return '';
  return `<tr>
    <td style="padding:5px 10px;color:#475569;font-size:13px;">${esc(label)}</td>
    <td style="padding:5px 10px;color:#0f172a;font-weight:600;text-align:right;font-size:13px;">₹${num.toLocaleString('en-IN')}</td>
  </tr>`;
}

const SERVICE_LABELS: Record<string, string> = {
  commercial: 'Hotel / Restaurant / Commercial Staff',
  hotel: 'Hotel / Restaurant / Commercial Staff',
  homecook: 'Home Cook / Domestic Maid',
  home: 'Home Cook / Domestic Maid',
  domestic: 'Home Cook / Domestic Maid',
  daily: 'Daily Basis Staff',
  party: 'Party / Event Chef',
};

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const refCode = body.refCode || 'N/A';
    const rawType = String(body.serviceType || body.jobCategory || body.bookingType || 'commercial').toLowerCase();
    const serviceLabel = SERVICE_LABELS[rawType] || rawType;
    const customerName = body.name || body.contactName || 'Customer';
    const phone = body.phone || body.contactPhone || 'N/A';
    const email = body.email || body.contactEmail || '';
    const state = body.state || '';
    const city = body.city || '';
    const address = body.address || body.outletAddress || body.venueAddress || '';
    const outletName = body.outletName || '';
    const title = body.title || '';
    const hiringPurpose = body.hiringPurpose || '';
    const joiningType = body.joiningType || '';
    const allowedLeave = body.allowedLeave || '';
    const appliedCoupon = body.appliedCoupon || '';
    const notes = body.notes || body.message || '';
    const sourceUrl = body.sourceUrl || '';
    const isUrgent = Boolean(body.isUrgent);

    const staffList = Array.isArray(body.staffRequirements)
      ? body.staffRequirements
      : Array.isArray(body.staffList)
      ? body.staffList
      : [];

    const eventDates = Array.isArray(body.eventDates) ? body.eventDates : [];
    const partyReq = body.partyRequirement || null;
    const pricing = body.pricing || body.billingSummary || {};

    // Build Staff Requirements HTML
    const staffCardsHtml = staffList.length
      ? staffList
          .map((item: any, idx: number) => {
            const fields = [
              row('Role / Position', item.role || item.category || 'Staff'),
              row('Service Category', item.category && item.role && item.category !== item.role ? item.category : ''),
              row('Count / Vacancies', item.count || item.noOfStaff || 1),
              row('Cook Preference', item.cookPreference),
              row('Gender Preference', item.genderPref || item.genderPreference),
              row('Family Members', item.familyMembers),
              row('Food Preference', item.foodPreference || item.food),
              row('Service Duration', item.serviceDuration || item.duration),
              row('Salary / Package', item.salary),
              row('Rate Per Day', item.ratePerDay ? `₹${Number(item.ratePerDay).toLocaleString('en-IN')}` : ''),
              row('Experience', item.experience),
              row('No. of Days', item.days || item.noOfDays),
              row('Start Date', item.startDate),
              row('End Date', item.endDate),
              row('Shift / Timing', item.timing || (item.startTime && item.endTime ? `${item.startTime} - ${item.endTime}` : '')),
              row('Accommodation', item.accommodation),
              row('Joining Timeline', item.joiningTimeline),
              row('Allowed Leave', item.allowedLeave),
              row('Item Notes', item.notes),
            ]
              .filter(Boolean)
              .join('');

            return `
              <div style="border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;margin-bottom:12px;">
                <div style="background:#f1f5f9;padding:8px 12px;font-weight:700;font-size:13px;color:#0f172a;">
                  Requirement #${idx + 1}: ${esc(item.role || item.category || 'Staff')} (× ${esc(item.count || item.noOfStaff || 1)})
                </div>
                <table style="width:100%;border-collapse:collapse;background:#ffffff;">
                  ${fields}
                </table>
              </div>
            `;
          })
          .join('')
      : '';

    // Build Party / Event Details HTML
    let partyHtml = '';
    if (eventDates.length > 0 || partyReq) {
      const addOns = partyReq?.addOns || {};
      const addOnItems: string[] = [];
      if (addOns.burnerStove) addOnItems.push('Burner Stove');
      if (addOns.crockery) addOnItems.push('Crockery');
      if (addOns.kitchenCleaner) addOnItems.push('Kitchen Cleaner');
      if (addOns.waiterStaff && Number(addOns.waiterStaff) > 0) addOnItems.push(`Waiter Staff (× ${addOns.waiterStaff})`);

      const datesHtml = eventDates
        .map((day: any, dIdx: number) => {
          const meals = Array.isArray(day.meals) ? day.meals : [];
          const mealsHtml = meals
            .map((m: any, mIdx: number) => {
              const dishesList = Array.isArray(m.selectedDishes) && m.selectedDishes.length > 0
                ? m.selectedDishes.join(', ')
                : '';
              const catCounts = m.categoryDishCounts && typeof m.categoryDishCounts === 'object'
                ? Object.entries(m.categoryDishCounts)
                    .filter(([, cnt]) => Number(cnt) > 0)
                    .map(([cat, cnt]) => `${cat}: ${cnt}`)
                    .join(', ')
                : '';

              return `
                <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:6px;padding:10px 12px;margin-top:8px;">
                  <div style="font-weight:700;font-size:13px;color:#15549a;margin-bottom:4px;">
                    Meal ${mIdx + 1}: ${esc(m.mealType || 'Meal')} ${m.servingTime ? `(${esc(m.servingTime)})` : ''}
                  </div>
                  <div style="font-size:12.5px;color:#334155;line-height:1.55;">
                    ${m.guests ? `<strong>Guests:</strong> ${esc(m.guests)} &nbsp;|&nbsp; ` : ''}
                    ${m.foodPreference ? `<strong>Food:</strong> ${esc(m.foodPreference)} &nbsp;|&nbsp; ` : ''}
                    ${m.totalDishesCount ? `<strong>Dishes Count:</strong> ${esc(m.totalDishesCount)}` : ''}
                    ${dishesList ? `<br/><strong>Selected Dishes:</strong> ${esc(dishesList)}` : ''}
                    ${catCounts ? `<br/><strong>Category Dish Counts:</strong> ${esc(catCounts)}` : ''}
                    ${m.notes ? `<br/><strong>Meal Notes:</strong> ${esc(m.notes)}` : ''}
                  </div>
                </div>
              `;
            })
            .join('');

          return `
            <div style="border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin-bottom:10px;background:#f8fafc;">
              <div style="font-weight:700;font-size:13.5px;color:#0f172a;">
                Day ${dIdx + 1}: ${esc(day.date || '')} ${day.occasion ? `— ${esc(day.occasion)}` : ''}
              </div>
              ${mealsHtml}
            </div>
          `;
        })
        .join('');

      partyHtml = `
        <h3 style="margin:20px 0 10px;font-size:14px;color:#0f172a;text-transform:uppercase;border-bottom:2px solid #e2e8f0;padding-bottom:6px;">
          Event &amp; Menu Details
        </h3>
        <table style="width:100%;border-collapse:collapse;margin-bottom:12px;">
          ${row('Occasion', body.occasion)}
          ${row('Event Date', body.dateOfEvent)}
          ${row('Total Guests', body.guestCount || body.noOfGuests)}
          ${row('Add-Ons', addOnItems.length ? addOnItems.join(', ') : 'None')}
          ${row('Menu Summary', partyReq?.menuDetails)}
        </table>
        ${datesHtml}
      `;
    }

    // Build Pricing HTML
    const pricingRows = [
      moneyRow('Staff Charges', pricing.staffCharges || pricing.staffChargesTotal),
      moneyRow('Guest Cooking Charges', pricing.guestCookingCharges),
      moneyRow('Dishes Cooking Charges', pricing.dishesCookingCharges),
      moneyRow('Add-Ons Charges', pricing.addOnsCharges),
      moneyRow('Plan / Processing Fee', pricing.planCharge || pricing.processingFee),
      moneyRow('Subtotal', pricing.subtotal),
      moneyRow('Discount', pricing.discount),
      moneyRow('GST', pricing.gst),
      moneyRow('Platform Fee', pricing.platformFee),
    ]
      .filter(Boolean)
      .join('');

    const totalAmount = Number(pricing.totalAmount || pricing.total || 0);
    const advanceAmount = Number(pricing.advancePayable || pricing.advance || 0);
    const duePay = Number(pricing.duePay || 0);

    const pricingHtml =
      pricingRows || totalAmount > 0 || advanceAmount > 0
        ? `
          <h3 style="margin:20px 0 10px;font-size:14px;color:#0f172a;text-transform:uppercase;border-bottom:2px solid #e2e8f0;padding-bottom:6px;">
            Pricing &amp; Payment Summary
          </h3>
          <table style="width:100%;border-collapse:collapse;background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;overflow:hidden;">
            ${pricingRows}
            ${totalAmount > 0 ? `<tr style="border-top:1px solid #93c5fd;"><td style="padding:7px 10px;font-weight:700;color:#0f172a;font-size:13.5px;">Total Amount</td><td style="padding:7px 10px;font-weight:700;color:#0f172a;text-align:right;font-size:13.5px;">₹${totalAmount.toLocaleString('en-IN')}</td></tr>` : ''}
            ${advanceAmount > 0 ? `<tr><td style="padding:6px 10px;font-weight:700;color:#15549a;font-size:13.5px;">Advance Payable</td><td style="padding:6px 10px;font-weight:700;color:#15549a;text-align:right;font-size:13.5px;">₹${advanceAmount.toLocaleString('en-IN')}</td></tr>` : ''}
            ${duePay > 0 ? `<tr><td style="padding:6px 10px;color:#475569;font-size:13px;">Balance Due Later</td><td style="padding:6px 10px;font-weight:600;color:#475569;text-align:right;font-size:13px;">₹${duePay.toLocaleString('en-IN')}</td></tr>` : ''}
          </table>
        `
        : '';

    const submittedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const html = `
      <div style="font-family: Arial, sans-serif; background-color: #f4f6f9; padding: 20px;">
        <div style="max-w: 680px; margin: 0 auto; background: #ffffff; border-radius: 10px; overflow: hidden; border: 1px solid #e2e8f0;">
          <div style="background: linear-gradient(135deg, #0b2d56, #15549a); color: #ffffff; padding: 22px 24px;">
            <p style="margin: 0 0 4px; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; opacity: 0.85;">
              New Website Hiring Submission ${isUrgent ? '• URGENT' : ''}
            </p>
            <h2 style="margin: 0; font-size: 20px;">${esc(serviceLabel)}</h2>
            ${title ? `<p style="margin: 6px 0 0; font-size: 13.5px; opacity: 0.95;">${esc(title)}</p>` : ''}
            <p style="margin: 8px 0 0; font-size: 13px; opacity: 0.9;">
              Ref ID: <strong>${esc(refCode)}</strong> &nbsp;|&nbsp; Time: ${esc(submittedAt)} IST
            </p>
          </div>

          <div style="padding: 22px 24px; color: #1e293b;">
            <h3 style="margin: 0 0 10px; font-size: 14px; color: #0f172a; text-transform: uppercase; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px;">
              Customer &amp; Location Details
            </h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
              ${row('Reference Code', refCode)}
              ${row('Service Category', serviceLabel)}
              ${row('Customer Name', customerName)}
              ${row('Phone Number', phone)}
              ${row('Email', email)}
              ${row('Outlet / Residence', outletName)}
              ${row('Hiring Purpose', hiringPurpose)}
              ${row('State', state)}
              ${row('City', city)}
              ${row('Full Address', address)}
              ${row('Joining Timeline', joiningType)}
              ${row('Allowed Leave', allowedLeave)}
              ${row('Coupon Applied', appliedCoupon)}
              ${row('Urgent Hiring', isUrgent ? 'Yes (Urgent)' : '')}
            </table>

            ${
              staffCardsHtml
                ? `<h3 style="margin: 18px 0 10px; font-size: 14px; color: #0f172a; text-transform: uppercase; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px;">
                    Staff / Cook Requirements
                  </h3>
                  ${staffCardsHtml}`
                : ''
            }

            ${partyHtml}
            ${pricingHtml}

            ${
              notes
                ? `<div style="margin-top: 18px; background: #f8fafc; border-left: 4px solid #15549a; padding: 12px 14px; font-size: 13px; white-space: pre-wrap;"><strong>Additional Notes:</strong>\n${esc(notes)}</div>`
                : ''
            }

            <p style="margin: 18px 0 0; padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 11.5px; color: #64748b;">
              Saved in ZomoCook Admin Panel (Jobs / Bookings). ${sourceUrl ? `<br/>Submitted from: ${esc(sourceUrl)}` : ''}
            </p>
          </div>
        </div>
      </div>
    `;

    const emailTrimmed = String(email || '').trim();
    const isValidCustomerEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed);
    const isPaymentConfirmed = String(body.paymentStatus || '').toUpperCase() === 'PAID';

    const emailTasks: Promise<unknown>[] = [
      sendAdminNotificationEmail({
        subject: `New Hiring Request [${refCode}] - ${serviceLabel} (${customerName})`,
        replyTo: isValidCustomerEmail ? emailTrimmed : undefined,
        html,
      }),
    ];

    if (isValidCustomerEmail && isPaymentConfirmed) {
      const customerHtml = `
        <div style="font-family: Arial, sans-serif; background-color: #f4f6f9; padding: 20px;">
          <div style="max-w: 660px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0;">
            <div style="background: linear-gradient(135deg, #0b2d56, #15549a); color: #ffffff; padding: 24px;">
              <p style="margin: 0 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 1.2px; opacity: 0.85;">
                ZomoCook Booking Confirmation
              </p>
              <h2 style="margin: 0; font-size: 21px;">We&apos;ve Received Your Requirement!</h2>
              <p style="margin: 8px 0 0; font-size: 13px; opacity: 0.92;">
                Reference ID: <strong>${esc(refCode)}</strong> &nbsp;|&nbsp; ${esc(submittedAt)} IST
              </p>
            </div>

            <div style="padding: 24px; color: #1e293b;">
              <p style="margin: 0 0 14px; font-size: 14.5px; line-height: 1.6;">
                Hi <strong>${esc(customerName)}</strong>,
              </p>
              <p style="margin: 0 0 18px; font-size: 14px; color: #334155; line-height: 1.65;">
                Thank you for choosing <strong>ZomoCook</strong>. Your request for <strong>${esc(serviceLabel)}</strong> has been successfully registered with us. Our staffing team is reviewing your requirement and will connect with you shortly.
              </p>

              <h3 style="margin: 0 0 10px; font-size: 13px; color: #0f172a; text-transform: uppercase; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px;">
                Your Booking Summary
              </h3>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
                ${row('Reference ID', refCode)}
                ${row('Service Category', serviceLabel)}
                ${row('Name', customerName)}
                ${row('Mobile Number', phone)}
                ${row('Outlet / Residence', outletName)}
                ${row('City', city)}
                ${row('State', state)}
                ${row('Address', address)}
                ${row('Joining Timeline', joiningType)}
              </table>

              ${
                staffCardsHtml
                  ? `<h3 style="margin: 18px 0 10px; font-size: 13px; color: #0f172a; text-transform: uppercase; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px;">
                      Staff / Cook Details
                    </h3>
                    ${staffCardsHtml}`
                  : ''
              }

              ${partyHtml}
              ${pricingHtml}

              <div style="margin-top: 20px; background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 10px; padding: 16px;">
                <p style="margin: 0 0 8px; font-size: 13.5px; font-weight: 700; color: #0c4a6e;">
                  What happens next?
                </p>
                <ul style="margin: 0; padding-left: 18px; font-size: 13px; color: #334155; line-height: 1.7;">
                  <li>Our hiring coordinator will review your requirements and match verified profiles.</li>
                  <li>You can track your booking status, shortlisted candidates, and trials directly on the <strong>ZomoCook App</strong> using your mobile number <strong>${esc(phone)}</strong>.</li>
                  <li>For urgent assistance, call us at <strong>+91 95198 08734</strong> or reply to <a href="mailto:support@zomocook.com" style="color: #15549a;">support@zomocook.com</a>.</li>
                </ul>
              </div>

              <div style="margin-top: 18px; text-align: center;">
                <a href="https://play.google.com/store/apps/details?id=digi.coders.zomocook&hl=en" style="display: inline-block; background: #15549a; color: #ffffff; text-decoration: none; font-weight: 700; font-size: 13px; padding: 11px 22px; border-radius: 8px;">
                  Track Booking on ZomoCook App
                </a>
              </div>

              <p style="margin: 22px 0 0; padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 11.5px; color: #64748b; text-align: center;">
                ZomoCook – Your Own Cook OPC Private Limited &nbsp;|&nbsp; PAN India Hospitality Staffing
              </p>
            </div>
          </div>
        </div>
      `;

      emailTasks.push(
        sendCustomerEmail({
          to: emailTrimmed,
          subject: `Booking Confirmation [${refCode}] - ${serviceLabel} | ZomoCook`,
          html: customerHtml,
        })
      );
    }

    // Build WhatsApp Template notification based on booking type
    const isQuickHiring =
      String(body.source || '').toLowerCase() === 'web-quick-hiring' ||
      String(body.hiringType || '').toLowerCase().includes('quick hiring');
    const totalStaffCount =
      staffList.reduce((sum: number, s: any) => sum + Number(s.count || s.noOfStaff || 1), 0) ||
      Number(body.vacancies || 1);
    const staffSummary =
      staffList
        .map((s: any) => s.role || s.category)
        .filter(Boolean)
        .join(', ') ||
      body.jobPosition ||
      'Cook / Staff';
    const fullLocation =
      [address, city, state].filter(Boolean).join(', ') || 'India';
    const paymentStatusText =
      String(body.paymentStatus || '').toUpperCase() === 'PAID'
        ? 'Paid'
        : advanceAmount > 0
        ? 'Processing / Payable'
        : 'Pending';

    let waPromise: Promise<unknown> | null = null;
    if (isPaymentConfirmed && phone && phone !== 'N/A') {
      if (isQuickHiring) {
        const plan = body.selectedPlan || {};
        const validityMonths = Number(plan.supportMonths || 1);
        const replacementsCount = Number(plan.replacements || 1);
        const pkgAmount = Number(pricing.subtotal || pricing.staffCharges || 0);
        const gstVal = Number(pricing.gst || Math.round(pkgAmount * 0.18));
        const totalVal = Number(pricing.totalAmount || pricing.total || pkgAmount + gstVal);
        waPromise = sendOmixoWhatsAppTemplate({
          to: phone,
          template: 'quick_hiring_booking',
          lang: 'en',
          variables: [
            customerName,
            refCode,
            rawType === 'homecook' || rawType === 'home' || rawType === 'domestic'
              ? 'Home Cook'
              : 'Commercial Staff',
            staffSummary,
            String(totalStaffCount),
            `${validityMonths} Month${validityMonths > 1 ? 's' : ''}`,
            String(replacementsCount),
            String(pkgAmount),
            String(gstVal),
            String(totalVal),
            paymentStatusText,
          ],
        });
      } else if (rawType === 'party') {
        const firstDay = eventDates[0] || {};
        const firstMeal = Array.isArray(firstDay.meals) ? firstDay.meals[0] || {} : {};
        waPromise = sendOmixoWhatsAppTemplate({
          to: phone,
          template: 'chef_for_party',
          lang: 'en',
          variables: [
            customerName,
            refCode,
            body.occasion || firstDay.occasion || 'Party / Occasion',
            String(body.guestCount || body.noOfGuests || firstMeal.guests || 'N/A'),
            String(body.dateOfEvent || firstDay.date || 'To be confirmed'),
            String(firstMeal.servingTime || 'As scheduled'),
            fullLocation,
            paymentStatusText,
          ],
        });
      } else if (rawType === 'daily') {
        const firstStaff = staffList[0] || {};
        waPromise = sendOmixoWhatsAppTemplate({
          to: phone,
          template: 'zomocook_daily_basis_staff_hiring',
          lang: 'en',
          variables: [
            customerName,
            refCode,
            staffSummary,
            String(totalStaffCount),
            String(firstStaff.startDate || body.dateOfEvent || 'To be confirmed'),
            String(
              firstStaff.timing ||
                (firstStaff.startTime && firstStaff.endTime
                  ? `${firstStaff.startTime} - ${firstStaff.endTime}`
                  : 'Full Shift')
            ),
            fullLocation,
            paymentStatusText,
          ],
        });
      } else if (rawType === 'homecook' || rawType === 'home' || rawType === 'domestic') {
        const firstStaff = staffList[0] || {};
        waPromise = sendOmixoWhatsAppTemplate({
          to: phone,
          template: 'domestick_cook_hiring',
          lang: 'en',
          variables: [
            customerName,
            refCode,
            firstStaff.cookPreference || body.cookPreference || staffSummary,
            String(totalStaffCount),
            firstStaff.genderPref || body.genderPreference || 'Anyone',
            firstStaff.serviceDuration || body.serviceDuration || 'Full Time',
            firstStaff.foodPreference || body.foodPreference || 'Veg / Non-Veg',
            fullLocation,
            paymentStatusText,
          ],
        });
      } else {
        waPromise = sendOmixoWhatsAppTemplate({
          to: phone,
          template: 'commercial_hiring_util',
          lang: 'en',
          variables: [
            outletName || customerName,
            refCode,
            staffSummary,
            String(totalStaffCount),
            fullLocation,
            paymentStatusText,
          ],
        });
      }
    }

    after(async () => {
      const allTasks = waPromise ? [...emailTasks, waPromise] : emailTasks;
      const results = await Promise.allSettled(allTasks);
      results.forEach((res, idx) => {
        if (res.status === 'rejected') {
          console.error(`Notification task #${idx} failed:`, res.reason);
        }
      });
    });

    return NextResponse.json({
      success: true,
      message: isValidCustomerEmail
        ? 'Admin & customer confirmation emails processed'
        : 'Admin notification email processed',
    });
  } catch (error: any) {
    console.error('Error in /api/notify-hiring:', error);
    return NextResponse.json(
      { success: false, message: error?.message || 'Failed to send email notification' },
      { status: 500 }
    );
  }
}
