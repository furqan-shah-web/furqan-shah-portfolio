import { FiGlobe, FiLayout, FiServer, FiTool } from 'react-icons/fi';
import Reveal from './Reveal';
import Socials from './Socials';
import CopyEmail from './CopyEmail';
import { Heading, Panel, card } from './ui';
import { site } from '../data/site';

// Skills ki patti jo side me chalti rehti hai
export function Marquee() {
  const items = site.skills.flatMap((g) => g.items);
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line py-4" aria-hidden="true">
      <div className="marquee flex w-max whitespace-nowrap text-muted">
        {row.map((s, i) => (
          <span key={i} className="pr-10">
            {s} <span className="pl-10 text-accent">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <Panel id="about" tone="a">
      <Heading title="About me" />
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal className="space-y-4 text-lg text-muted">
          {site.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={120} className="grid content-start gap-3">
          {site.facts.map((f) => (
            <div key={f.label} className="flex justify-between gap-4 rounded-xl border border-line bg-bg px-5 py-4">
              <strong>{f.label}</strong>
              <span className="text-muted">{f.value}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </Panel>
  );
}

export function Skills() {
  return (
    <Panel id="skills" tone="b">
      <Heading title="Skills" sub="The tools I use to design, build and publish websites." />
      <div className="grid gap-5 md:grid-cols-3">
        {site.skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 100} className={`${card} transition hover:-translate-y-1 hover:border-accent`}>
            <h3 className="font-head text-xl font-bold">{g.group}</h3>
            <p className="mb-4 mt-1 text-sm text-muted">{g.note}</p>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="rounded-full bg-soft px-3 py-1 text-sm font-medium">{s}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Panel>
  );
}

const serviceIcons = [FiGlobe, FiLayout, FiServer, FiTool];

export function Services() {
  return (
    <Panel id="services" tone="a">
      <Heading title="Services" sub="What I can build for you." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {site.services.map((s, i) => {
          const Icon = serviceIcons[i % serviceIcons.length];
          return (
            <Reveal key={s.title} delay={i * 90} className={`${card} transition hover:-translate-y-1 hover:border-accent`}>
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-soft text-accent"><Icon size={20} /></span>
              <h3 className="font-head text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </Reveal>
          );
        })}
      </div>
    </Panel>
  );
}

export function Process() {
  return (
    <Panel id="process" tone="b">
      <Heading title="How I work" sub="Four steps from idea to a live website." />
      <ol className="grid gap-5 md:grid-cols-4">
        {site.process.map((p, i) => (
          <li key={p.title} className="list-none">
            <Reveal delay={i * 90} className={card}>
              <span className="font-head text-3xl font-extrabold text-accent">0{i + 1}</span>
              <h3 className="mt-2 font-head text-lg font-bold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

// Menu ka "Contact" yahin aata hai (id="contact")
export function Footer() {
  return (
    <footer id="contact" className="relative z-10 mx-auto max-w-6xl px-4 pb-10 pt-4 sm:pt-5">
      <div className="rounded-3xl border border-line bg-surface p-6 shadow-[0_14px_40px_-24px_rgba(20,40,110,.45)] sm:p-8">
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>{site.email && <CopyEmail email={site.email} />}</div>
          <Socials />
        </div>
        <p className="mt-8 border-t border-line pt-5 text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
