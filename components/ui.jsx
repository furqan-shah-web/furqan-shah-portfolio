import Reveal from './Reveal';

export const wrap = 'mx-auto max-w-6xl px-5 py-20';
export const card = 'rounded-2xl border border-line bg-bg p-6';

export function Heading({ title, sub }) {
  return (
    <Reveal className="mb-10 max-w-xl">
      <h2 className="font-head text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-muted">{sub}</p>}
    </Reveal>
  );
}

// Har section ek alag dabba: charo taraf border aur halka shadow.
// tone "a" = safed/surface, tone "b" = halka alag rang, taake farq saaf dikhe.
export function Panel({ id, tone = 'a', children }) {
  const bg = tone === 'a' ? 'bg-surface' : 'bg-soft/50';
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-4 sm:py-5">
      <div className={`rounded-3xl border border-line ${bg} px-5 py-12 shadow-[0_14px_40px_-24px_rgba(20,40,110,.45)] sm:px-10`}>
        {children}
      </div>
    </section>
  );
}
