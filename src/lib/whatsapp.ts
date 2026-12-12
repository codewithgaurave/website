const OMIXO_API_URL =
  process.env.OMIXO_API_URL || 'https://api.omixo.ai/api/v1/messages/send';
const OMIXO_API_KEY =
  process.env.OMIXO_API_KEY ||
  'cpaas_Z9cv73liQZ4CMrvRV8b0C8ZyxNkT1d8hPhTGF5aG7q6U9mr5';

export function formatWhatsAppPhone(phone: unknown): string | null {
  const digits = String(phone ?? '').replace(/\D/g, '');
  if (!digits) return null;
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `91${digits.slice(1)}`;
  if (digits.length >= 11 && digits.startsWith('91')) return digits;
  return digits.length >= 10 ? digits : null;
}

export async function sendOmixoWhatsAppTemplate({
  to,
  template,
  lang = 'en',
  variables = [],
  mediaUrl,
}: {
  to: string;
  template: string;
  lang?: 'en' | 'hi';
  variables?: Array<string | number>;
  mediaUrl?: string;
}) {
  const formattedTo = formatWhatsAppPhone(to);
  if (!formattedTo) {
    return { skipped: true, reason: 'Invalid phone number' };
  }

  const payload: Record<string, unknown> = {
    to: formattedTo,
    type: 'template',
    template,
    lang,
  };

  if (variables.length > 0) {
    payload.variables = variables.map((v) =>
      String(v ?? '').trim() || 'N/A'
    );
  }

  if (mediaUrl) {
    payload.media_url = mediaUrl;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(OMIXO_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': OMIXO_API_KEY,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error(`[Omixo WA Error] template=${template} to=${formattedTo}:`, data);
      return { success: false, status: res.status, data };
    }
    return { success: true, data };
  } catch (err) {
    console.error(`[Omixo WA Exception] template=${template} to=${formattedTo}:`, err);
    return { success: false, error: err };
  } finally {
    clearTimeout(timer);
  }
}
