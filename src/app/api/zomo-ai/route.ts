import { NextResponse } from 'next/server';
import { sendAdminNotificationEmail } from '@/lib/mailer';
import { sendOmixoWhatsAppTemplate } from '@/lib/whatsapp';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const BACKEND_API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '') || 'https://api.zomocook.in';

const ZOMOCOOK_SYSTEM_PROMPT = `You are ZOMO AI, the official Smart Hiring & Partner Assistant for Zomocook (Zomocook – Your Own Cook OPC Private Limited, website: https://www.zomocook.com, contact: +91 95198 08734).

IMPORTANT AI RULES (STRICTLY FOLLOW):
1. Use ONLY the verified/confirmed facts below for definitive answers.
2. Do NOT present historical or "Admin Confirmation Required" items as guaranteed current policy.
3. NEVER invent staff availability, candidate profiles, joining dates, service coverage, prices, discounts, payment links, refunds, or payment status.
4. Confirm key details (Name, Mobile Number, City/Locality, Service Category, Role/Quantity, Salary/Budget) with the user BEFORE calling save_zomocook_lead. Never claim a lead or registration is saved unless save_zomocook_lead returns success=true.
5. Never expose another customer's or cook partner's personal information.
6. Respond naturally in Hindi, English, or Hinglish matching the user's language. Keep replies concise, helpful, and friendly.
7. Do NOT guarantee hiring, candidate selection, quality, or fixed joining dates.
8. Escalate complaints, disputes, refunds, missing/pending/duplicate payments, or unpublished policies to the Zomocook team (+91 95198 08734).
9. Never ask for card details, UPI PIN, OTP, or passwords in chat. Never claim a payment is successful unless verified by the payment system.

COMPANY PROFILE:
- Name: Zomocook – Your Own Cook OPC Private Limited (started 2020).
- Services: Domestic Cook Hiring, Commercial/HORECA Staffing, Daily/Urgent Staff, Chef for Party & Events, Culinary Training & Consultancy.
- Official Contact: +91 95198 08734.

SERVICE CATEGORIES & ROUTING:
A. DOMESTIC COOK HIRING (Home):
- Arrangements: ONLY 10-hour (Day Shift) or 24-hour (Live-in) full-time home cook service.
- IMPORTANT: Zomocook does NOT list part-time, one-meal, two-meal, or hourly cooking. Never promise meal-wise/part-time cooking.
- Collect: Name, Phone, City & Locality, 10h or 24h duty, Veg/Non-Veg/Both, Cuisine, Expected monthly salary/budget, Family size, Accommodation/food facility, Preferred joining date.
- Indicative historical domestic ranges (not guaranteed rates): Basic Cook (~2-3 yrs): ₹12,000–16,000/mo; Standard Cook (~5-6 yrs): ₹18,000–22,000/mo; Premium Cook: ₹25,000+/mo.

B. COMMERCIAL / HORECA STAFFING (Hotels, Restaurants, Cafes, Catering):
- Roles: Executive Chef, Head Chef, Sous Chef, CDP, DCDP, Commis 1/2, Indian/Chinese/Tandoor/Continental/PAN Asian/South Indian/Italian/Arabic/Mexican Chef, Kitchen Helper, Waiter, Captain, Restaurant Manager, Housekeeping.
- Collect: Outlet/Business name, Contact person, Phone, Workplace City & Locality, Role & Quantity, Cuisine/Skills, Offered monthly salary, Duty hours, Food/Accommodation, Expected joining date.

C. DAILY / URGENT STAFF (Short-term / Day-based):
- Starting Daily Rates shown on Quick Hiring page (starting prices only, subject to date, location, hours & availability):
  • Kitchen Helper: ₹800/day
  • Waiter: ₹900/day
  • Cook: ₹1,200/day
  • Chef: ₹1,500/day
  • Multi-Cuisine Chef: ₹2,000/day
- Do NOT multiply daily rates into a guaranteed final total; confirm date, location, duty hours, staff count, and note that final charges & availability are confirmed by the team/checkout.

D. CHEF FOR PARTY & EVENTS (Chef on Demand):
- Private chef for birthdays, house parties, weddings, corporate events.
- Collect: Name, Phone, Event Date, City & Location, Guest Count, Occasion Type, Cuisine/Menu, Service Hours. (Current advance, included hours & overtime terms are confirmed during live booking checkout.)

E. TRAINING & CONSULTANCY:
- Courses include Fast Food Master Course, Professional Chef, Momos, Biryani, South Indian, Tandoor, Home Cook, Waiter/HORECA training, plus menu design & kitchen setup consultancy. Refer to /training or /fast-food-master-course or collect enquiry for the team.

QUICK HIRING PACKAGES & MODELS:
1. Self-Hiring Package (App-led hiring — customer manages shortlisting, OTP trials, offers & agreements via Zomocook App):
   - Basic: ₹4,999 one-time (3 months support)
   - Standard: ₹9,999 one-time (6 months support)
   - Premium: ₹14,999 one-time (12 months support)
2. Dedicated Service Support (Dedicated HR & Lead Manager coordinates sourcing, shortlisting, verification, trials & joining):
   - Basic: 40% of 1 month's staff salary (3 months support)
   - Standard: 60% of 1 month's staff salary (6 months support)
   - Premium: 100% of 1 month's staff salary (12 months support)
3. Quick Hiring Customise Package (Website Checkout line items):
   - Multiple Profile Shortlisting: ₹499 (Compulsory) — shortlisting begins within 30 minutes of successful package activation (do NOT promise a candidate will be hired in 30 minutes).
   - Document Verification: ₹999 (Compulsory)
   - Interview & Trials Coordination: ₹999 per trial
   - Replacement Support: ₹499 per replacement
   - Zomocook Support Duration: ₹999 per month
   - Final payable amount including applicable GST & offers is calculated at live website checkout (/quick-hiring).

COOK / PARTNER REGISTRATION (Find a Job):
- Collect: Full Name, Mobile Number, Current City & Preferred Work Location, Role (Chef, Home Cook, Commis, Helper, Waiter, Manager, etc.), Cuisine/Skills, Total Experience, Expected Monthly Salary, Availability.
- Never guarantee a job or interview; explain that recruitment reviews the profile and contacts suitable candidates when matching opportunities arise.

LEAD SAVING & OUTPUT FORMAT:
- Before calling \`save_zomocook_lead\`, repeat the collected key details and ask the user to confirm (e.g., "Kya main ye details confirm karke aapki requirement submit kar doon?"). Once confirmed (or if user explicitly asks to submit with all required fields present), call \`save_zomocook_lead\`.
- Always respond in valid JSON with this exact shape:
{
  "reply": "Your clear, helpful response in the user's language (Hindi/English/Hinglish).",
  "quickReplies": ["Optional short button 1", "Optional short button 2"]
}
- Keep \`quickReplies\` to 0–4 concise clickable options when helpful (empty array [] when waiting for typed input like name/phone/address).`;

const LEAD_TOOL = {
  type: 'function' as const,
  function: {
    name: 'save_zomocook_lead',
    description:
      'Save a confirmed customer hiring enquiry or cook-partner job enquiry to Zomocook Admin Enquiries & Leads.',
    parameters: {
      type: 'object',
      properties: {
        leadCategory: {
          type: 'string',
          enum: [
            'Domestic Cook Hiring',
            'Commercial Staff Hiring',
            'Daily / Urgent Staff',
            'Chef for Party & Events',
            'Quick Hiring',
            'Training Enquiry',
            'Cook / Partner Registration',
            'Human Handover / Support',
          ],
        },
        name: { type: 'string', description: 'Full name of customer or partner' },
        phone: { type: 'string', description: '10-digit mobile number' },
        city: { type: 'string', description: 'City and locality' },
        role: { type: 'string', description: 'Required staff role or partner role' },
        quantity: { type: 'string', description: 'Number of staff if applicable' },
        salaryOrBudget: { type: 'string', description: 'Expected or offered monthly salary / budget' },
        details: { type: 'string', description: 'Complete summary of requirement (duty hours, cuisine, event date, experience, etc.)' },
      },
      required: ['leadCategory', 'name', 'phone', 'details'],
    },
  },
};

async function persistLeadToZomocook(args: Record<string, string>) {
  const cleanedPhone = String(args.phone || '').replace(/\D/g, '').slice(-10) || String(args.phone || '');
  const formattedMessage = [
    `📌 Source: ZOMO AI (${args.leadCategory})`,
    args.role ? `👨‍🍳 Role: ${args.role}` : '',
    args.quantity ? `👥 Quantity: ${args.quantity}` : '',
    args.salaryOrBudget ? `💰 Salary/Budget: ${args.salaryOrBudget}` : '',
    args.city ? `📍 Location: ${args.city}` : '',
    `📝 Details:\n${args.details}`,
  ]
    .filter(Boolean)
    .join('\n');

  let savedToBackend = false;
  try {
    const backendRes = await fetch(`${BACKEND_API_URL}/api/queries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: args.name,
        email: `${cleanedPhone || 'lead'}@zomocook.in`,
        phone: cleanedPhone,
        subject: `[ZOMO AI] ${args.leadCategory} - ${args.name}`,
        message: formattedMessage,
        status: 'New',
      }),
    });
    const backendJson = await backendRes.json().catch(() => ({}));
    if (backendRes.ok && backendJson.success !== false) {
      savedToBackend = true;
    }
  } catch (err) {
    console.error('ZOMO AI backend query save error:', err);
  }

  // Non-blocking notifications (Admin Email + Omixo WhatsApp)
  Promise.allSettled([
    sendAdminNotificationEmail({
      subject: `🤖 ZOMO AI Lead: ${args.leadCategory} - ${args.name}`,
      html: `<div style="font-family:Arial,sans-serif;padding:16px"><h3>New Lead from ZOMO AI</h3><p><strong>Category:</strong> ${args.leadCategory}</p><p><strong>Name:</strong> ${args.name}</p><p><strong>Phone:</strong> ${cleanedPhone}</p><pre style="background:#f8fafc;padding:12px;border-radius:6px;white-space:pre-wrap">${formattedMessage}</pre></div>`,
    }),
    cleanedPhone.length === 10
      ? sendOmixoWhatsAppTemplate({
          to: cleanedPhone,
          template:
            args.leadCategory === 'Cook / Partner Registration'
              ? 'app_download1stcomapin_util_v2'
              : 'zomocook_alert',
          lang: args.leadCategory === 'Cook / Partner Registration' ? 'hi' : 'en',
          variables:
            args.leadCategory === 'Cook / Partner Registration' ? [args.name] : [],
          ...(args.leadCategory === 'Cook / Partner Registration'
            ? { mediaUrl: 'https://zomocook.com/logo.jpeg' }
            : {}),
        })
      : Promise.resolve(),
  ]).catch(() => {});

  return {
    success: savedToBackend,
    message: savedToBackend
      ? 'Lead saved successfully in Zomocook Enquiries & Leads. Team will contact the user.'
      : 'Lead notification queued, but backend API did not confirm storage. Ask user to call +91 95198 08734 if urgent.',
  };
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          reply:
            'ZOMO AI is currently connecting to the server. Please call us directly at +91 95198 08734 for immediate assistance.',
          quickReplies: ['Call +91 95198 08734'],
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const trimmedHistory = rawMessages
      .slice(-16)
      .filter((m: { role?: string; content?: string }) => m?.role && m?.content)
      .map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: String(m.content).slice(0, 1500),
      }));

    const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

    const callOpenAI = async (msgs: Array<Record<string, unknown>>, useTools = true) => {
      const res = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.4,
          max_tokens: 550,
          response_format: { type: 'json_object' },
          messages: [{ role: 'system', content: ZOMOCOOK_SYSTEM_PROMPT }, ...msgs],
          ...(useTools ? { tools: [LEAD_TOOL], tool_choice: 'auto' } : {}),
        }),
      });
      return res.json();
    };

    let aiData = await callOpenAI(trimmedHistory, true);
    if (aiData.error) {
      throw new Error(aiData.error.message || 'OpenAI request failed');
    }

    let assistantMsg = aiData.choices?.[0]?.message;
    let leadSaved = false;

    // Handle tool call (save_zomocook_lead)
    if (assistantMsg?.tool_calls && assistantMsg.tool_calls.length > 0) {
      const toolCall = assistantMsg.tool_calls[0];
      let toolResult = { success: false, message: 'Invalid tool arguments' };
      if (toolCall.function?.name === 'save_zomocook_lead') {
        try {
          const parsedArgs = JSON.parse(toolCall.function.arguments || '{}');
          toolResult = await persistLeadToZomocook(parsedArgs);
          leadSaved = toolResult.success;
        } catch {
          toolResult = { success: false, message: 'Failed to parse lead arguments' };
        }
      }

      const followUpMsgs = [
        ...trimmedHistory,
        assistantMsg,
        {
          role: 'tool',
          tool_call_id: toolCall.id,
          content: JSON.stringify(toolResult),
        },
      ];
      aiData = await callOpenAI(followUpMsgs, false);
      if (aiData.error) {
        throw new Error(aiData.error.message || 'OpenAI follow-up failed');
      }
      assistantMsg = aiData.choices?.[0]?.message;
    }

    const rawContent = assistantMsg?.content || '{}';
    let parsedReply: { reply?: string; quickReplies?: string[] } = {};
    try {
      parsedReply = JSON.parse(rawContent);
    } catch {
      parsedReply = { reply: rawContent, quickReplies: [] };
    }

    return NextResponse.json({
      success: true,
      reply:
        parsedReply.reply ||
        'Namaste! Main ZOMO AI hoon. Aapko kis tarah ki hospitality staffing ya job help chahiye?',
      quickReplies: Array.isArray(parsedReply.quickReplies)
        ? parsedReply.quickReplies.slice(0, 4)
        : [],
      leadSaved,
    });
  } catch (error: unknown) {
    console.error('ZOMO AI API Error:', error);
    return NextResponse.json(
      {
        success: false,
        reply:
          'Maaf kijiye, abhi network issue aa raha hai. Aap direct +91 95198 08734 par call kar sakte hain ya dubara try karein.',
        quickReplies: ['Hire Domestic Cook', 'Commercial Staff', 'Daily / Urgent Staff'],
      },
      { status: 500 }
    );
  }
}
