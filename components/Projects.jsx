'use client';
import { useEffect, useState } from 'react';
import { FiExternalLink, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { Heading, Panel, card } from './ui';
import { site } from '../data/site';

const tags = ['All', ...new Set(site.projects.flatMap((p) => p.tags))];

// Screen ke hisab se ek row me kitne cards aate hain (3, 2 ya 1)
function useColumns() {
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const calc = () => setCols(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);
  return cols;
}

export default function Projects() {
  const [tag, setTag] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const cols = useColumns();

  const filtered = site.projects.filter((p) => tag === 'All' || p.tags.includes(tag));
  const hasMore = filtered.length > cols;
  const list = showAll ? filtered : filtered.slice(0, cols);

  return (
    <Panel id="projects" tone="a">
      <Heading title="Projects" sub="A few things I’ve built." />
      {tags.length > 2 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${tag === t ? 'border-accent bg-accent text-onaccent' : 'border-line text-muted hover:border-accent'}`}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <article key={p.title} className={`${card} flex flex-col overflow-hidden !p-0 transition hover:-translate-y-1 hover:border-accent`}>
            {p.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image} alt={p.title} className="h-44 w-full object-cover" />
            ) : (
              <div className="grid h-44 place-items-center bg-soft font-head text-3xl font-extrabold text-accent">{p.title}</div>
            )}
            <div className="flex flex-1 flex-col gap-3 p-6">
              <h3 className="font-head text-xl font-bold">{p.title}</h3>
              <p className="text-sm text-muted">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-soft px-3 py-1 text-xs font-medium">{t}</span>
                ))}
              </div>
              <div className="mt-auto flex gap-4 pt-2 text-sm font-semibold text-accent">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline"><FiExternalLink /> Live site</a>
                )}
                {p.code && (
                  <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline"><FaGithub /> Code</a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg px-6 py-3 font-semibold transition hover:-translate-y-0.5 hover:border-accent"
          >
            {showAll ? (
              <>Show less <FiChevronUp /></>
            ) : (
              <>See all projects ({filtered.length}) <FiChevronDown /></>
            )}
          </button>
        </div>
      )}
    </Panel>
  );
}