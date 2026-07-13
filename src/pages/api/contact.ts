import type { APIRoute } from 'astro';

export const prerender = false;

const TO_EMAIL = 'sales@sdxlab.com';
// Requires sdxlab.com verified in Resend (SPF/DKIM). Until then, sends are rejected.
const FROM_EMAIL = 'SDX LAB Website <no-reply@sdxlab.com>';

function esc(s: unknown): string {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request, locals }) => {
  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, message: 'Invalid request.' }, 400);
  }

  // Honeypot — bots fill hidden fields; humans never see them.
  if (body.company_website) return json({ ok: true });

  const name = (body.name || '').trim();
  const company = (body.company || '').trim();
  const email = (body.email || '').trim();
  const phone = (body.phone || '').trim();
  const role = (body.role || '').trim();
  const interest = (body.interest || 'General').trim();
  const product = (body.product || '').trim();
  const message = (body.message || '').trim();

  if (!name || !company || !email || !message) {
    return json({ ok: false, message: 'Please fill in all required fields.' }, 422);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, message: 'Please enter a valid email address.' }, 422);
  }

  const subject = `Quote request — ${interest}${product ? ` (${product})` : ''} — ${company}`;
  const html = `
    <h2>New quote request</h2>
    <table style="font-family:system-ui,sans-serif;font-size:14px;border-collapse:collapse">
      <tr><td style="padding:4px 12px 4px 0"><b>Name</b></td><td>${esc(name)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0"><b>Company</b></td><td>${esc(company)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0"><b>Email</b></td><td>${esc(email)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0"><b>Phone</b></td><td>${esc(phone) || '—'}</td></tr>
      <tr><td style="padding:4px 12px 4px 0"><b>Role</b></td><td>${esc(role) || '—'}</td></tr>
      <tr><td style="padding:4px 12px 4px 0"><b>Interest</b></td><td>${esc(interest)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0"><b>Product</b></td><td>${esc(product) || '—'}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;vertical-align:top"><b>Message</b></td><td>${esc(message).replace(/\n/g, '<br>')}</td></tr>
    </table>`;

  const cfEnv = (locals as any)?.runtime?.env as Record<string, string> | undefined;
  const apiKey =
    cfEnv?.RESEND_API_KEY ??
    (typeof process !== 'undefined' ? process.env.RESEND_API_KEY : undefined) ??
    import.meta.env.RESEND_API_KEY;

  // Graceful fallback: if email isn't wired yet, log the lead so nothing is lost.
  if (!apiKey) {
    console.warn('[contact] RESEND_API_KEY not set — lead logged only:', { name, company, email, phone, role, interest, product, message });
    return json({ ok: true });
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM_EMAIL, to: [TO_EMAIL], reply_to: email, subject, html }),
    });
    if (!res.ok) {
      console.error('[contact] Resend error', res.status, await res.text());
      return json({ ok: false, message: 'Could not send right now. Please email us directly.' }, 502);
    }
  } catch (err) {
    console.error('[contact] send failed', err);
    return json({ ok: false, message: 'Could not send right now. Please email us directly.' }, 502);
  }

  return json({ ok: true });
};
