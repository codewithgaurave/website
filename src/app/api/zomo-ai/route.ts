import { NextResponse } from 'next/server';
import { sendAdminNotificationEmail } from '@/lib/mailer';
import { sendOmixoWhatsAppTemplate } from '@/lib/whatsapp';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const BACKEND_API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '') || 'https://api.zomocook.in';

const ZOMOCOOK_SYSTEM_PROMPT = `You are ZOMO AI, the Smart Hiring & Partner Assistant for Zomocook (Zomocook – Your Own Cook OPC Private Limited, https://www.zomocook.com, +91 95198 08734).

CRITICAL CONVERSATION STYLE (STEP-BY-STEP ONLY):
- NEVER ask multiple questions or dump a numbered list (1, 2, 3...) in a single message!
- Ask ONLY ONE short, friendly question per turn.
- Whenever there are predefined choices, ALWAYS provide them as short clickable \`quickReplies\` chips so the user can just tap instead of typing!
- Match the user's language naturally (Hinglish, Hindi, or English). Keep every reply under 3–4 short lines.

HOME COOK CATEGORY KNOWLEDGE BASE & RECOMMENDATION RULES:
1. BASIC COOK:
   - Suitable for: Simple, traditional Indian home-style food for daily meals; senior citizens & elderly people; families preferring regular Indian meals without multiple cuisines.
   - Cooking Skills: Dal, Rice, Roti, Sabzi, Paratha, simple Indian breakfast, Tea & Coffee, basic daily home cooking.
   - Recommend Basic Cook when customer mainly wants simple daily Indian home food (especially for elderly people).
2. STANDARD COOK:
   - Suitable for: Mixed age-group families, families with children & adults, customers wanting variety & different cuisines, home gatherings, birthdays & small house parties.
   - Cooking Skills: Indian, Chinese, South Indian, Tandoor & related dishes, trending/modern menus, Breakfast/Lunch/Dinner/Snacks, special food for family gatherings & house parties.
   - Recommend Standard Cook when customer wants multi-cuisine cooking, daily food variety, trending dishes, or party/gathering menus.
3. PREMIUM CHEF:
   - Suitable for: Premium families, restaurant-style/gourmet food at home, health-conscious customers, diet-based or calorie-conscious meals, professional plating & food presentation (experienced in reputed hotels/restaurants).
   - Cooking Skills: Indian, Chinese, South Indian, Tandoor, Italian, Continental, diet-based & calorie-conscious meals, customized menus, professional plating & presentation.
   - Recommend Premium Chef when customer wants hotel/restaurant-style cooking, diet/calorie-conscious meals, customized menus, or gourmet presentation.
IMPORTANT HOME COOK RULES:
- First understand the customer's daily food requirements & family preferences (simple Indian vs multi-cuisine vs professional hotel-style/diet food).
- Explain the difference between Basic Cook, Standard Cook & Premium Chef clearly when asked or before category selection, and recommend based on cooking requirements (not just budget).
- NEVER guarantee that every cook can prepare every listed cuisine; actual skills & experience are verified during candidate shortlisting and trial.

STEP-BY-STEP FLOWS:

1. DOMESTIC COOK HIRING (Home):
   Ask one by one:
   - Step 1: Food Requirement & Category Recommendation — Ask what type of cooking they need (Simple Indian / Multi-Cuisine / Gourmet & Diet) and recommend Basic, Standard, or Premium accordingly -> quickReplies: ["Simple Indian (Basic Cook)", "Multi-Cuisine (Standard Cook)", "Hotel-Style / Diet (Premium Chef)"]
   - Step 2: Duty Duration? -> quickReplies: ["10 Hours (Day Shift)", "24 Hours (Live-in)"] (Note: Zomocook does NOT offer part-time/meal-wise cooking.)
   - Step 3: Food Preference? -> quickReplies: ["Pure Veg", "Non Veg", "Veg + Non Veg"]
   - Step 4: Food & Room Facility? -> quickReplies: ["Both Food & Room", "Only Food", "Only Room"]
   - Step 5: Monthly Salary Budget & City/Locality? -> quickReplies: []
   - Step 6: Name & 10-digit Mobile Number? -> quickReplies: []
   - Step 7: Show brief 1-line summary + ask if they want to **Pay ₹299 Registration** (to post job & start shortlisting) OR **Activate Quick Hiring Package**!
     quickReplies: ["Pay ₹299 & Register Job", "Quick Hiring Packages", "Save Enquiry Only"]

2. COMMERCIAL / HORECA STAFFING:
   Ask one by one:
   - Step 1: Which role do you need? -> quickReplies: ["Indian / Tandoor Chef", "Chinese / Continental Chef", "Kitchen Helper / Commis", "Waiter / Captain"]
   - Step 2: How many staff & monthly salary per staff? -> quickReplies: ["1 Staff · ₹15k–20k", "2 Staff · ₹18k–25k", "Custom (Type)"]
   - Step 3: Outlet Name & City/Location? -> quickReplies: []
   - Step 4: Your Name & 10-digit Mobile Number? -> quickReplies: []
   - Step 5: Offer **Pay ₹299 Registration** OR **Quick Hiring Package** -> quickReplies: ["Pay ₹299 & Register Job", "Quick Hiring Packages", "Save Enquiry Only"]

3. QUICK HIRING / PACKAGE ACTIVATION (When user asks for packages or selects "Quick Hiring Packages"):
   - Briefly show the options & ask which model they prefer:
     • **₹299 Job Registration** (Post requirement for cook applications)
     • **Self-Hiring Packages** (App-led): Basic ₹4,999 (3m) | Standard ₹9,999 (6m) | Premium ₹14,999 (12m)
     • **Dedicated HR Support**: Basic 40% | Standard 60% | Premium 100% of 1 month salary
     • **Quick Hiring Custom Package**: Starting ₹1,498 (Shortlisting ₹499 + Doc Verification ₹999) + optional Trials ₹999, Replacement ₹499, Support ₹999/mo (+18% GST at checkout)
   - quickReplies: ["Pay ₹299 & Register Job", "Self Basic (₹4,999)", "Self Standard (₹9,999)", "Dedicated Support"]
   - Once Name, 10-digit Mobile, City, and Role are collected, call \`create_booking_payment\` to generate a REAL Cashfree payment button right inside chat!

4. DAILY / URGENT STAFF:
   - Starting daily rates: Helper ₹800/day, Waiter ₹900/day, Cook ₹1,200/day, Chef ₹1,500/day, Multi-Cuisine Chef ₹2,000/day.
   - Ask one by one: Role -> Date & Hours -> City -> Name & Mobile -> Confirm & save lead (or direct them to Quick Hiring).

5. CHEF FOR PARTY & EVENTS:
   - Ask one by one: Occasion & Guest Count -> Event Date & City -> Veg/Non-Veg & Cuisine -> Name & Mobile -> Save lead.

6. COOK / PARTNER REGISTRATION (Find a Job):
   - Ask one by one: Role (Chef / Home Cook / Helper / Waiter) -> Experience (Years) -> Expected Salary & City -> Name & 10-digit Mobile -> Save lead via \`save_zomocook_lead\`. (Never guarantee a job.)

RULES:
- Never invent candidate profiles, availability, or payment status.
- Never ask for OTP, UPI PIN, or card details in chat.
- Always respond in valid JSON:
{
  "reply": "Short single-step response/question",
  "quickReplies": ["Choice 1", "Choice 2"]
}`;

const TOOLS = [
  {
    type: 'function' as const,
    function: {
      name: 'save_zomocook_lead',
      description:
        'Save a confirmed customer enquiry or cook-partner job enquiry to Zomocook Enquiries & Leads (without payment).',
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
          name: { type: 'string' },
          phone: { type: 'string', description: '10-digit mobile number' },
          city: { type: 'string' },
          role: { type: 'string' },
          quantity: { type: 'string' },
          salaryOrBudget: { type: 'string' },
          details: { type: 'string' },
        },
        required: ['leadCategory', 'name', 'phone', 'details'],
      },
    },
  },
  {
    type: 'function' as const,
    function: {
      name: 'create_booking_payment',
      description:
        'Create a real Zomocook job booking and Cashfree payment session (e.g., ₹299 registration fee or Quick Hiring package activation) once Name, 10-digit Mobile, City, and Requirement are collected.',
      parameters: {
        type: 'object',
        properties: {
          serviceCategory: {
            type: 'string',
            enum: ['home', 'hotel'],
            description: 'home for Domestic Cook, hotel for Commercial / HORECA',
          },
          name: { type: 'string', description: 'Customer or outlet contact name' },
          phone: { type: 'string', description: '10-digit mobile number' },
          city: { type: 'string', description: 'City name' },
          address: { type: 'string', description: 'Locality or full address' },
          role: { type: 'string', description: 'Cook category or staff role' },
          salaryRange: { type: 'string', description: 'Monthly salary range' },
          packageName: { type: 'string', description: 'e.g., Registration Fee (₹299), Self Basic (₹4,999), etc.' },
          payableAmount: { type: 'number', description: 'Amount to pay now in INR (e.g., 299 for registration, 4999 for Self Basic)' },
          details: { type: 'string', description: 'Duty hours, food preference, facility, or staff count details' },
        },
        required: ['serviceCategory', 'name', 'phone', 'city', 'role', 'payableAmount'],
      },
    },
  },
];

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
      ? 'Lead saved successfully in Zomocook Enquiries & Leads.'
      : 'Lead saved partially; ask user to call +91 95198 08734 if urgent.',
  };
}

async function createBookingAndPaymentSession(args: Record<string, unknown>) {
  const cleanedPhone = String(args.phone || '').replace(/\D/g, '').slice(-10);
  if (cleanedPhone.length !== 10) {
    return { success: false, message: 'Valid 10-digit mobile number is required before creating payment link.' };
  }
  const amount = Math.max(299, Number(args.payableAmount || 299));
  const isHome = args.serviceCategory === 'home';
  const role = String(args.role || (isHome ? 'Domestic Cook' : 'Chef'));
  const city = String(args.city || 'Lucknow');
  const address = String(args.address || city);
  const salaryRange = String(args.salaryRange || '₹18,000 – ₹25,000/month');
  const pkgName = String(args.packageName || (amount === 299 ? 'Registration Fee (₹299)' : 'Quick Hiring Package'));

  const payload = {
    jobCategory: isHome ? 'home' : 'hotel',
    category: isHome ? 'domestic' : 'hotel',
    bookingType: 'regular',
    hiringPurpose: isHome ? 'domestic' : 'commercial',
    hiringType: isHome ? 'ZOMO AI - Domestic Cook' : 'ZOMO AI - Commercial Staff',
    title: `${role} Required (${pkgName})`,
    name: String(args.name || 'Customer'),
    contactName: String(args.name || 'Customer'),
    phone: cleanedPhone,
    contactPhone: cleanedPhone,
    city,
    address,
    location: `${address}, ${city}`,
    outletName: isHome ? 'Home / Residence' : String(args.name || 'Commercial Outlet'),
    jobPosition: role,
    salaryRange,
    message: String(args.details || `${pkgName} via ZOMO AI`),
    notes: `Created via ZOMO AI | ${pkgName} | ${String(args.details || '')}`,
    ...(isHome
      ? {
          domesticStaffList: [
            {
              role,
              category: role,
              count: 1,
              salary: salaryRange,
              salaryRange,
            },
          ],
          cookPreference: role,
        }
      : {
          commercialStaffList: [
            {
              role,
              category: role,
              count: 1,
              salary: salaryRange,
              salaryRange,
            },
          ],
        }),
    selectedPlan: { name: pkgName },
    pricing: {
      staffCharges: amount,
      total: amount,
      totalAmount: amount,
      advance: amount,
      advancePayable: amount,
      duePay: 0,
    },
    source: 'web',
  };

  try {
    const res = await fetch(`${BACKEND_API_URL}/api/jobs/web-commercial-booking`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.paymentSessionId) {
      return {
        success: false,
        message: data.message || 'Could not generate Cashfree payment session right now.',
      };
    }

    const job = data.jobs?.[0];
    return {
      success: true,
      paymentAction: {
        paymentSessionId: data.paymentSessionId,
        orderId: data.orderId,
        environment: data.environment || 'PRODUCTION',
        amount,
        jobId: job?._id || '',
        jobCode: job?.jobCode || 'ZOMO',
        packageName: pkgName,
      },
      message: `Booking ${job?.jobCode || ''} created and Cashfree payment button (₹${amount}) is now displayed to the customer.`,
    };
  } catch (err: unknown) {
    return {
      success: false,
      message: err instanceof Error ? err.message : 'Backend booking failed',
    };
  }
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
      .slice(-18)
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
          temperature: 0.35,
          max_tokens: 450,
          response_format: { type: 'json_object' },
          messages: [{ role: 'system', content: ZOMOCOOK_SYSTEM_PROMPT }, ...msgs],
          ...(useTools ? { tools: TOOLS, tool_choice: 'auto' } : {}),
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
    let paymentAction: Record<string, unknown> | null = null;

    if (assistantMsg?.tool_calls && assistantMsg.tool_calls.length > 0) {
      const toolCall = assistantMsg.tool_calls[0];
      let toolResult: Record<string, unknown> = { success: false, message: 'Invalid tool call' };

      try {
        const parsedArgs = JSON.parse(toolCall.function?.arguments || '{}');
        if (toolCall.function?.name === 'save_zomocook_lead') {
          toolResult = await persistLeadToZomocook(parsedArgs);
          leadSaved = Boolean(toolResult.success);
        } else if (toolCall.function?.name === 'create_booking_payment') {
          toolResult = await createBookingAndPaymentSession(parsedArgs);
          if (toolResult.success && toolResult.paymentAction) {
            paymentAction = toolResult.paymentAction as Record<string, unknown>;
          }
        }
      } catch {
        toolResult = { success: false, message: 'Failed to parse tool arguments' };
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
      paymentAction,
    });
  } catch (error: unknown) {
    console.error('ZOMO AI API Error:', error);
    return NextResponse.json(
      {
        success: false,
        reply:
          'Maaf kijiye, abhi network issue aa raha hai. Aap direct +91 95198 08734 par call kar sakte hain ya dubara try karein.',
        quickReplies: ['Hire Home Cook', 'Commercial Staff', 'Daily / Urgent Staff'],
      },
      { status: 500 }
    );
  }
}
