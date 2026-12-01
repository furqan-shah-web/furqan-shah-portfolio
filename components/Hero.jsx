import { FaReact, FaCode } from 'react-icons/fa';
import { FiDownload } from 'react-icons/fi';
import Typing from './Typing';
import Counter from './Counter';
import Socials from './Socials';
import { site } from '../data/site';

const BLOB = '58% 42% 50% 50% / 46% 54% 46% 54%';
const BLOB2 = '46% 54% 42% 58% / 52% 44% 56% 48%';

function Photo({ initialsSize }) {
  return site.photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={site.photo} alt={site.name} className="h-full w-full object-cover" />
  ) : (
    <div className={`grid h-full place-items-center font-head font-extrabold text-accent ${initialsSize}`}>{site.initials}</div>
  );
}

function Available({ className = '' }) {
  return (
    <p className={`items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted ${className}`}>
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
      {site.available}
    </p>
  );
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-28 md:grid-cols-[1.1fr_.9fr] md:pt-36">
      <div>
        {/* Phone: patti left par, chhoti photo right par */}
        <div className="rise flex items-center justify-between gap-3 md:hidden">
          <Available className="inline-flex" />
          <div className="h-[5.75rem] w-20 shrink-0 overflow-hidden border-2 border-accent bg-soft" style={{ borderRadius: BLOB }}>
            <Photo initialsSize="text-3xl" />
          </div>
        </div>
        {/* Bari screen: sirf patti */}
        <Available className="rise hidden md:inline-flex" />

        <h1 className="rise mt-5 font-head text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl" style={{ '--d': '.1s' }}>
          Hi, I’m {site.firstName}.
        </h1>
        <p className="rise mt-4 font-head text-2xl text-muted sm:text-3xl" style={{ '--d': '.2s' }}>
          I’m a <Typing words={site.roles} />
        </p>
        <p className="rise mt-5 max-w-md text-lg text-muted" style={{ '--d': '.3s' }}>{site.bio}</p>

        <div className="rise mt-7 flex flex-wrap gap-3" style={{ '--d': '.4s' }}>
          <a href="#projects" className="rounded-xl bg-accent px-5 py-3 font-semibold text-onaccent transition hover:-translate-y-0.5">See my projects</a>
          {site.cv ? (
            <a href={site.cv} download className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 font-semibold transition hover:-translate-y-0.5 hover:border-accent">
              <FiDownload /> Download CV
            </a>
          ) : (
            <a href="#contact" className="rounded-xl border border-line px-5 py-3 font-semibold transition hover:-translate-y-0.5 hover:border-accent">Contact me</a>
          )}
        </div>

        <div className="rise mt-6" style={{ '--d': '.5s' }}><Socials withEmail /></div>

        <div className="rise mt-9 flex gap-9" style={{ '--d': '.6s' }}>
          {site.stats.map((s) => (
            <div key={s.label}>
              <p className="font-head text-3xl font-bold"><Counter value={s.value} suffix={s.suffix} /></p>
              <p className="text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bari photo sirf bari screen par */}
      <div className="rise relative mx-auto hidden h-[22rem] w-full max-w-sm items-center justify-center md:flex" style={{ '--d': '.25s' }}>
        <div className="absolute h-72 w-72 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />
        <div className="absolute h-[19rem] w-[17rem] translate-x-3 translate-y-3 border-2 border-dashed border-accent/50" style={{ borderRadius: BLOB2 }} aria-hidden="true" />
        <div className="relative h-[19rem] w-[17rem] overflow-hidden border-2 border-accent bg-soft" style={{ borderRadius: BLOB }}>
          <Photo initialsSize="text-7xl" />
        </div>
        <span className="floaty absolute left-0 top-6 flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm shadow-sm">
          <FaReact className="text-accent" /> React
        </span>
        <span className="floaty absolute bottom-8 right-0 rounded-xl bg-hi px-3 py-2 text-sm font-semibold text-onhi" style={{ '--d': '1.2s' }}>Next.js</span>
        <span className="floaty absolute right-1 top-24 grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface text-accent shadow-sm" style={{ '--d': '2.2s' }}>
          <FaCode />
        </span>
      </div>
    </section>
  );
}
