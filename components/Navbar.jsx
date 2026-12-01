'use client';
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import { site } from '../data/site';

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Services', '#services'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav className="w-full max-w-3xl rounded-3xl border border-line bg-surface/85 px-3 py-2 shadow-sm backdrop-blur" aria-label="Main">
        <div className="flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2 pl-1 font-head font-bold">
            {site.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={site.photo} alt={site.name} className="h-9 w-9 rounded-full border-2 border-accent object-cover" />
            ) : (
              <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm text-onaccent">{site.initials}</span>
            )}
            <span className="hidden sm:inline">{site.name}</span>
          </a>
          <ul className="hidden items-center gap-1 text-sm text-muted md:flex">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="rounded-full px-3 py-1.5 transition hover:bg-soft hover:text-ink">{label}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden"
            >
              {open ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </div>
        {open && (
          <ul className="mt-2 grid gap-1 border-t border-line pt-2 text-sm md:hidden">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-soft">{label}</a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
