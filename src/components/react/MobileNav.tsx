import { Fragment, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface Item { label: string; href: string; }
interface Group { title: string; items: Item[]; }

interface Props {
  groups: Group[];
  solutions: Item[];
  links: Item[];
  currentPath?: string;
}

export default function MobileNav({ groups, solutions, links, currentPath = '' }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? currentPath === '/' : currentPath.startsWith(href);
  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-10 items-center justify-center rounded-lg text-white transition hover:bg-white/10"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-6" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-x-0 bottom-0 top-16 z-[60] overflow-y-auto bg-void">
            <nav className="flex flex-col gap-1 px-5 py-6">
              <a href="/about" onClick={close} className={`rounded-xl px-4 py-3 text-lg font-semibold transition ${isActive('/about') ? 'text-[color:var(--color-brand-300)]' : 'text-white hover:bg-white/5'}`}>About</a>

              <p className="px-1 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-[color:var(--color-faint)]">Newbridge</p>
              {groups.map((g) => (
                <Fragment key={g.title}>
                  <p className="mt-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-[color:var(--color-brand-300)]">{g.title}</p>
                  {g.items.map((it) => (
                    <a
                      key={it.href}
                      href={it.href}
                      onClick={close}
                      className={`ml-1 rounded-xl px-4 py-2.5 text-base font-medium transition ${
                        isActive(it.href) ? 'text-[color:var(--color-brand-300)]' : 'text-[color:var(--color-body)] hover:bg-white/5'
                      }`}
                    >
                      {it.label}
                    </a>
                  ))}
                </Fragment>
              ))}

              <a href="/solutions" onClick={close} className="mt-4 rounded-xl px-4 py-3 text-lg font-semibold text-white hover:bg-white/5">Solutions</a>
              {solutions.map((it) => (
                <a key={it.href} href={it.href} onClick={close} className="ml-1 rounded-xl px-4 py-2.5 text-base font-medium text-[color:var(--color-body)] transition hover:bg-white/5">{it.label}</a>
              ))}

              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={close} className={`mt-1 rounded-xl px-4 py-3 text-lg font-semibold transition ${isActive(l.href) ? 'text-[color:var(--color-brand-300)]' : 'text-white hover:bg-white/5'}`}>{l.label}</a>
              ))}

              <a href="/contact" onClick={close} className="mt-4 inline-flex items-center justify-center rounded-full bg-[color:var(--color-brand-500)] px-6 py-3.5 text-base font-semibold text-[#04231d] shadow-lg transition hover:bg-[color:var(--color-brand-400)]">Request a Quote</a>
            </nav>
          </div>,
          document.body
        )}
    </div>
  );
}
