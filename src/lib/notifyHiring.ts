/**
 * Fire-and-forget client helper to send an admin email notification
 * via /api/notify-hiring whenever a hiring form is submitted.
 */
export function notifyHiringAdmin(payload: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  try {
    fetch('/api/notify-hiring', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        sourceUrl: window.location.href,
      }),
    }).catch((err) => {
      console.warn('Hiring email notification skipped:', err);
    });
  } catch {
    // Non-blocking
  }
}
