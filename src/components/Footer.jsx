import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { site } from '../config/site';
import { nav } from '../data/content';
import { handleAnchor } from '../lib/scroll';
import Magnetic from './Magnetic';
import './Footer.css';

const socialLabels = { instagram: 'Instagram', youtube: 'YouTube', linkedin: 'LinkedIn', vimeo: 'Vimeo', x: 'X' };

export default function Footer() {
  const { contact, social, brand } = site;
  const socials = Object.entries(social).filter(([, url]) => url);
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <img src={brand.wordmark} alt="FILMFORGE — Made to make an impact." className="footer__wordmark" width="1200" height="220" loading="lazy" />
          </div>
          <Magnetic>
            <a href="#home" onClick={handleAnchor} className="footer__top-btn" aria-label="Back to top" data-cursor="TOP">
              <ArrowUp size={20} />
            </a>
          </Magnetic>
        </div>

        <div className="footer__cols">
          <nav aria-label="Footer">
            <h2 className="footer__h mono">Navigate</h2>
            <ul>
              {nav.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`} onClick={handleAnchor}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="footer__h mono">Contact</h2>
            <ul>
              <li className="footer__person">{contact.person}</li>
              {contact.phone && <li><a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}>{contact.phone}</a></li>}
              {contact.email && <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              {contact.location && <li>{contact.location}</li>}
              <li><a href="#contact" onClick={handleAnchor} className="footer__enquire">Send a project enquiry <ArrowUpRight size={14} /></a></li>
            </ul>
          </div>
          {socials.length > 0 && (
            <div>
              <h2 className="footer__h mono">Follow</h2>
              <ul>
                {socials.map(([k, url]) => (
                  <li key={k}><a href={url} target="_blank" rel="noopener noreferrer">{socialLabels[k] || k} <ArrowUpRight size={14} /></a></li>
                ))}
              </ul>
            </div>
          )}
          <div className="footer__statement">
            <p>AI-powered filmmaking, cinematic storytelling and next-generation motion design for brands that want to be remembered.</p>
          </div>
        </div>

        <div className="footer__base mono">
          <span>© {year} {brand.name}. All rights reserved.</span>
          <span>{brand.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
