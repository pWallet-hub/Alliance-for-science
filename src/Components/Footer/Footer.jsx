import React from 'react';
import './Footer.css';
import footBg from '../../assets/image/alliance-image-bg.jpg';
import audience from '../../assets/image/Audience.jpg';
import award from '../../assets/image/afs-image.jpg';
import whyBg from '../../assets/image/bd-image.jpg';
import annual from '../../assets/image/annual-review.jpg';
import media from '../../assets/image/media-award.jpg';
import eventBg from '../../assets/image/alliance-image-bg.jpg';
import contactPerson from '../../assets/image/Dr.Giles-Oldroyd-holding-BT-Cassava&Non-bt-Cassava.png';
import { MdOutlineEmail, MdOutlineLocationOn } from "react-icons/md";
import { FaFacebook, FaInstagram, FaPhoneAlt } from "react-icons/fa";
import { FaXTwitter, FaQuoteLeft, FaLeaf } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import { Link, useLocation } from 'react-router-dom';

/* Line-art doodles used on the contact card */
function Sprig({ className = '' }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 180 170" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M30 150C40 100 60 50 85 12C110 50 112 100 92 142" />
      <path d="M92 142C120 110 150 92 176 90C150 130 120 142 92 142Z" />
      <circle cx="30" cy="130" r="20" /><circle cx="70" cy="152" r="18" /><circle cx="26" cy="128" r="6" />
    </svg>
  );
}
function Wheat({ className = '' }) {
  const ear = (x, y, s = 1) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0V70" />
      <path d="M0 0C-6 -8 -6 -16 0 -22C6 -16 6 -8 0 0Z" />
      <path d="M0 14C-9 8 -12 0 -10 -8C-2 -6 2 2 0 14Z" /><path d="M0 14C9 8 12 0 10 -8C2 -6 -2 2 0 14Z" />
      <path d="M0 32C-9 26 -12 18 -10 10C-2 12 2 20 0 32Z" /><path d="M0 32C9 26 12 18 10 10C2 12 -2 20 0 32Z" />
      <path d="M0 50C-9 44 -12 36 -10 28C-2 30 2 38 0 50Z" /><path d="M0 50C9 44 12 36 10 28C2 30 -2 38 0 50Z" />
    </g>
  );
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 220 120" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ear(110, 22, 1.25)}{ear(78, 40)}{ear(142, 40)}{ear(48, 56, .85)}{ear(172, 56, .85)}
      <path d="M10 116C60 106 160 106 210 116" />
    </svg>
  );
}

/* One quote per page. Edit the text, author and label freely; unknown routes use "default". */
const PAGE_QUOTES = {
  '/': {
    label: 'Our Voice',
    text: 'Science communication turns evidence into trust, and trust into food security for every smallholder farmer in Rwanda.',
    author: 'Alliance for Science Rwanda',
    role: 'Science communication · Rwanda',
  },
  '/about': {
    label: 'Our Story',
    text: 'We exist to bring evidence-based agricultural science closer to the people it is meant to serve.',
    author: 'Alliance for Science Rwanda',
    role: 'Who we are · Rwanda',
  },
  '/team': {
    label: 'Our People',
    text: 'Behind every trusted message is a team of communicators, scientists and farmers working side by side.',
    author: 'The AfS Rwanda Team',
    role: 'Our team · Kigali',
  },
  '/news': {
    label: 'Latest Stories',
    text: 'When research is documented honestly and shared openly, communities can decide with confidence.',
    author: 'Alliance for Science Rwanda',
    role: 'News & media · Rwanda',
  },
  '/activities': {
    label: 'Our Work',
    text: 'From the laboratory to the field, every stage of research deserves to be seen, understood and explained.',
    author: 'Alliance for Science Rwanda',
    role: 'Activities · Rwanda',
  },
  '/gallery': {
    label: 'In Pictures',
    text: 'Every photograph is evidence that science, when shared, belongs to everyone.',
    author: 'Alliance for Science Rwanda',
    role: 'Gallery · Rwanda',
  },
  default: {
    label: 'Our Voice',
    text: 'Science communication turns evidence into trust, and trust into food security for every smallholder farmer in Rwanda.',
    author: 'Alliance for Science Rwanda',
    role: 'Science communication · Rwanda',
  },
};

const Footer = () => {
  const { pathname } = useLocation();
  const key = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const section = '/' + key.split('/')[1]; /* /news/some-article -> /news */
  const quote = PAGE_QUOTES[key] || PAGE_QUOTES[section] || PAGE_QUOTES.default;
  const usefulLinks = [
    { label: 'Home',          path: '/' },
    { label: 'About Us',      path: '/about' },
    { label: 'Our Team',      path: '/team' },
    { label: 'News & Viewer', path: '/news' },
    { label: 'Activities',    path: '/activities' },
  ];

  const services = [
    'Food Security',
    'Climate Resilience',
    'Research Documentation',
    'Policy Advocacy',
    'Science Communication',
  ];

  const news = [
    { date: 'October, 2021',  title: 'OFAB Rwanda Chapter Launch & Science Media Desk' },
    { date: 'February, 2023', title: 'Media Engagement & Biosafety Awareness Workshop' },
  ];
  const galleryStrip = [audience, award, eventBg, whyBg, annual, media];

  return (
    <div className="site-end">

      {/* GALLERY STRIP on a white background */}
      <div className="footer-gallery-wrap">
        <div className="footer-gallery-strip" aria-label="Alliance for Science Rwanda activities">
          {galleryStrip.map((src, i) => (
            <figure key={i}><img src={src} alt="" loading="lazy" /></figure>
          ))}
        </div>
      </div>

      {/* QUOTE CTA: straddles the page above and the footer below */}
      <section className="cta-section" id="contact">
        <div className="cta-container">
          <div className="cta-panel">
            <div className="cta-bg" aria-hidden="true">
              <img className="cta-bg-photo" src={audience} alt="" loading="lazy" />
              <div className="cta-bg-tint" />
              <Wheat className="doodle-wheat" />
            </div>
            <Sprig className="doodle-sprig-cta" />

            <div className="cta-content">
              <span className="cta-eyebrow"><FaLeaf /> {quote.label}</span>
              <FaQuoteLeft className="cta-quote-mark" />
              <blockquote className="cta-quote" key={key}>
                <p>{quote.text}</p>
              </blockquote>
              <div className="cta-author">
                <strong>{quote.author}</strong>
                <small>{quote.role}</small>
              </div>
              <a href="mailto:n.agape@afs-rwanda.org" className="cta-btn">Contact Us Today <ArrowUpRight size={16} /></a>
            </div>

            <img className="cta-person" src={contactPerson} alt="Speaker at an Alliance for Science Rwanda session" loading="lazy" />
          </div>
        </div>
      </section>

      <footer className="footer" style={{ '--footer-bg': `url(${footBg})` }}>
        <div className="footer-container">

          {/* CONTACT US */}
          <div className="footer-col footer-col--contact">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <span className="contact-circle"><MdOutlineEmail /></span>
                <div>
                  <small>Email us:</small>
                  <a href="mailto:rwandaafs@gmail.com">rwandaafs@gmail.com</a>
                </div>
              </li>
              <li>
                <span className="contact-circle"><MdOutlineLocationOn /></span>
                <div>
                  <small>Location:</small>
                  <span>Hallmark 24X8+GFQ, KG 17 Ave, Kigali, Rwanda</span>
                </div>
              </li>
              <li>
                <span className="contact-circle"><FaPhoneAlt /></span>
                <div>
                  <small>Phone:</small>
                  <a href="tel:+250788667469">+250 788 667 469</a>
                </div>
              </li>
            </ul>
          </div>

          {/* USEFUL LINK */}
          <div className="footer-col">
            <h4 className="footer-heading">Useful Link</h4>
            <ul className="footer-links">
              {usefulLinks.map((l) => (
                <li key={l.path}>
                  <Link to={l.path}><span className="chev">&gt;&gt;</span>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* OUR SERVICES */}
          <div className="footer-col">
            <h4 className="footer-heading">Our Services</h4>
            <ul className="footer-links">
              {services.map((s) => (
                <li key={s}>
                  <Link to="/activities"><span className="chev">&gt;&gt;</span>{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* OUR NEWS */}
          <div className="footer-col footer-col--news">
            <h4 className="footer-heading">Our News</h4>
            <ul className="footer-news">
              {news.map((n, i) => (
                <li key={i}>
                  <Link to="/news" className="news-item">
                    <div>
                      <time>{n.date}</time>
                      <p>{n.title}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer-bottom-wrap">
          <div className="footer-bottom">
            <span className="footer-copy">
              © {new Date().getFullYear()} Alliance for Science Rwanda. All rights reserved.
            </span>
            <div className="footer-bottom-right">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Use</a>
              <div className="footer-social">
                <a href="https://www.facebook.com/watch/?v=182093260236045" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook /></a>
                <a href="https://x.com/scienceally_rw?lang=en" target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter /></a>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;