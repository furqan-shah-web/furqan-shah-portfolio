'use client';
import { useState } from 'react';
import { FiCopy, FiCheck, FiMail } from 'react-icons/fi';

// Email aur uske saath chhota copy button
export default function CopyEmail({ email }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const t = document.createElement('textarea');
      t.value = email;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={`mailto:${email}`} className="inline-flex items-center gap-2 font-medium transition hover:text-accent">
        <FiMail className="text-accent" size={20} />
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg px-3 py-1.5 text-sm transition hover:border-accent"
      >
        {done ? <FiCheck /> : <FiCopy />}
        {done ? 'Copied' : 'Copy'}
      </button>
      <span role="status" className="sr-only">{done ? 'Email copied' : ''}</span>
    </div>
  );
}
