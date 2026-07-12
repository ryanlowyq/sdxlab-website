import { useEffect, useState, type FormEvent } from 'react';

const INTERESTS = [
  'Newbridge Access Points',
  'Newbridge Platform',
  'Wi-Fi as a Service',
  'Partner Program',
  'Structured Cabling & Fibre',
  'Enterprise Networking',
  'Servers, Storage & NAS',
  'Security & Surveillance',
  'Software & Managed Services',
  'General enquiry',
] as const;

const ROLES = ['System Integrator / Reseller', 'End Customer', 'Consultant', 'Other'] as const;

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [interest, setInterest] = useState<string>('General enquiry');
  const [product, setProduct] = useState('');

  // Pre-fill from ?interest= / ?product= set by product-page CTAs.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const qi = q.get('interest');
    const qp = q.get('product');
    if (qi) {
      const match = INTERESTS.find((i) => i.toLowerCase() === qi.toLowerCase());
      if (match) setInterest(match);
    }
    if (qp) setProduct(qp);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setError('');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || 'Something went wrong. Please try again.');
      }
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-[color:var(--color-brand-500)]/30 bg-[color:var(--color-brand-500)]/10 p-8 text-center">
        <div className="mx-auto mb-4 inline-flex size-12 items-center justify-center rounded-full bg-[color:var(--color-brand-500)] text-[#04231d]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="size-6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-white">Thank you — request received.</h3>
        <p className="mt-2 text-[color:var(--color-muted)]">Our team will reply within one business day.</p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-5 text-sm font-semibold text-[color:var(--color-brand-300)] hover:text-white">
          Send another request
        </button>
      </div>
    );
  }

  const field =
    'w-full rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-void)] px-4 py-3 text-[color:var(--color-body)] outline-none transition placeholder:text-[color:var(--color-faint)] focus:border-[color:var(--color-brand-400)] focus:ring-4 focus:ring-[color:var(--color-brand-500)]/20';
  const label = 'mb-1.5 block text-sm font-semibold text-white';
  const req = <span className="text-[color:var(--color-orchid-300)]">*</span>;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="absolute left-[-9999px] h-0 w-0 opacity-0" aria-hidden="true" />
      <input type="hidden" name="product" value={product} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">Full name {req}</label>
          <input id="name" name="name" required className={field} placeholder="Jane Tan" autoComplete="name" />
        </div>
        <div>
          <label className={label} htmlFor="company">Company {req}</label>
          <input id="company" name="company" required className={field} placeholder="Acme Sdn Bhd" autoComplete="organization" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="email">Work email {req}</label>
          <input id="email" name="email" type="email" required className={field} placeholder="jane@acme.com" autoComplete="email" />
        </div>
        <div>
          <label className={label} htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" className={field} placeholder="+60 12-345 6789" autoComplete="tel" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="role">I am a</label>
          <select id="role" name="role" defaultValue={ROLES[0]} className={field}>
            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="interest">Interested in</label>
          <select id="interest" name="interest" value={interest} onChange={(e) => setInterest(e.target.value)} className={field}>
            {INTERESTS.map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
      </div>

      {product && (
        <p className="rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-void)] px-4 py-2.5 text-sm text-[color:var(--color-muted)]">
          Regarding <span className="font-mono font-semibold text-[color:var(--color-brand-300)]">{product}</span>
        </p>
      )}

      <div>
        <label className={label} htmlFor="message">Tell us about your project {req}</label>
        <textarea id="message" name="message" required rows={4} className={field} placeholder="Sites, number of access points, timelines, or what you'd like quoted." />
      </div>

      {status === 'error' && (
        <p className="rounded-lg bg-[color:var(--color-orchid-500)]/15 px-4 py-3 text-sm font-medium text-[color:var(--color-orchid-300)]" role="alert">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--color-brand-500)] px-7 py-3.5 text-base font-semibold text-[#04231d] shadow-[0_10px_30px_-10px_rgba(47,179,157,0.7)] transition hover:bg-[color:var(--color-brand-400)] disabled:opacity-60 sm:w-auto"
      >
        {status === 'submitting' ? 'Sending…' : 'Request a quote'}
      </button>
      <p className="text-xs text-[color:var(--color-faint)]">
        By submitting, you agree to be contacted about your enquiry. We respect your privacy and never share your details.
      </p>
    </form>
  );
}
