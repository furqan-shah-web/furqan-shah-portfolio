import { FaGithub, FaLinkedin, FaInstagram, FaFacebook, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiFiverr, SiUpwork } from 'react-icons/si';
import { FiMail } from 'react-icons/fi';
import { site } from '../data/site';

const icons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  facebook: FaFacebook,
  youtube: FaYoutube,
  x: FaXTwitter,
  whatsapp: FaWhatsapp,
  fiverr: SiFiverr,
  upwork: SiUpwork,
};

const btn =
  'grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-muted transition hover:-translate-y-1 hover:border-accent hover:text-accent';

// Sirf unhi ke icons jinka link data/site.js me likha ho.
// withEmail = true ho to sab se pehle Gmail ka icon bhi aata hai (hero ke liye).
export default function Socials({ withEmail = false }) {
  const items = Object.entries(site.socials).filter(([, url]) => url);
  const showMail = withEmail && site.email;
  if (!items.length && !showMail) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {showMail && (
        <li>
          <a href={`mailto:${site.email}`} aria-label="Email" className={btn}>
            <FiMail size={18} />
          </a>
        </li>
      )}
      {items.map(([name, url]) => {
        const Icon = icons[name];
        return (
          <li key={name}>
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className={btn}>
              <Icon size={18} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
