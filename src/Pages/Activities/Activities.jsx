import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import './Activities.css';

// Images
import station from '../../assets/image/rubona-field.jpg';
import activityImage1 from '../../assets/image/teck.jpg';
import activityImage2 from '../../assets/image/pacifique.jpg';
import activityImage3 from '../../assets/image/bg-image.jpg';
import trustedImage from '../../assets/image/trusted.jpg';

/* ─────────────────────────────────────────────────────────────
   PROJECT DATA
   Sources: RAB, AATF, CIP, IITA, Danforth Center, The New Times
───────────────────────────────────────────────────────────── */
const projects = [
  {
    id: 'ofab',
    title: 'OFAB Rwanda Project',
    category: 'Science Communication',
    image: activityImage2,
    info: [
      { k: 'Host', v: 'RAB (Rwanda Agriculture and Animal Resources Development Board)' },
      { k: 'Category', v: 'Science Communication' },
      { k: 'Partner', v: 'AATF' },
      { k: 'Launched', v: '27 October 2021' },
      { k: 'Location', v: 'Kigali, Rwanda' },
    ],
    intro: [
      'The Open Forum on Agricultural Biotechnology in Africa (OFAB) is a partnership platform created by the African Agricultural Technology Foundation (AATF) in 2006 to build an enabling environment for biotechnology research, development and deployment for the benefit of smallholder farmers.',
      'The Rwanda Chapter was launched in Kigali on 27 October 2021 and is hosted by RAB, making Rwanda the eighth country in the OFAB network. Alliance for Science Rwanda works alongside the chapter on media training, youth engagement and public dialogue.',
    ],
    facts: [
      { n: '2006', l: 'OFAB founded by AATF' },
      { n: '8', l: 'Countries in the OFAB network' },
      { n: '2021', l: 'Rwanda Chapter launched' },
    ],
    challengeTitle: 'Project Challenge',
    challenge: [
      'Misinformation and myths about genetically modified crops slow public understanding and make it harder for farmers, journalists and decision-makers to weigh the evidence. Rwanda had active tissue-culture work but no commercial biotech crops, so a trusted space for open, science-based conversation was needed.',
    ],
    checklist: [
      'Media training for agricultural journalists',
      'Annual OFAB Media Awards',
      'Biotechnology youth ambassador workshops',
      'Roundtables for regulators, scientists and farmers',
    ],
    sectionTitle: 'Who OFAB Brings Together',
    section: [
      'OFAB convenes policy makers, the media, farmers, biosafety regulators, scientists, industry and consumers. The goal is to demystify the technology, strengthen coordination among stakeholders and support informed decisions under Rwanda\u2019s Biosafety Law.',
    ],
    url: 'https://www.ofabrwanda.rw/',
    urlLabel: 'ofabrwanda.rw',
  },
  {
    id: 'biocap',
    title: 'BioCap Rwanda Project',
    category: 'Capacity Building',
    image: activityImage3,
    info: [
      { k: 'Lead', v: 'CIP with RAB' },
      { k: 'Category', v: 'Crop Biotechnology' },
      { k: 'Funder', v: 'Gates Foundation' },
      { k: 'Launched', v: '15 December 2025 (5 years)' },
      { k: 'Location', v: 'RAB Rubona Station, Huye' },
    ],
    intro: [
      'The Rwanda Biotechnology Capacity Building (BioCap) Project is a five-year initiative to build national capacity in modern crop biotechnology. Its flagship is a Centre of Excellence for Crop Biotechnology at RAB Rubona Station in Huye District, where Rwandan scientists are trained in genetic transformation, genome editing, molecular diagnostics and biosafety.',
      'The project is led by the International Potato Center (CIP) and RAB, supported by the Gates Foundation, with partners including IITA, the Donald Danforth Plant Science Center, Michigan State University and Alliance for Science Rwanda.',
    ],
    facts: [
      { n: '3', l: 'Priority crops: potato, cassava, banana' },
      { n: '5 yrs', l: 'Project duration' },
      { n: '~$15M', l: 'Reported programme value' },
    ],
    challengeTitle: 'Project Challenge',
    challenge: [
      'Late blight in potato, cassava brown streak disease and banana bacterial wilt cause heavy yield losses for smallholder farmers. Rwanda needs its own scientists, laboratories and regulatory data to develop, assess and deploy improved varieties that fit national priorities.',
    ],
    checklist: [
      'Centre of Excellence at RAB Rubona',
      'Training in genome editing and genetic transformation',
      'Banana gene-editing component led by IITA',
      'Safety and regulatory data generation',
    ],
    sectionTitle: 'From Laboratory to Farmer\u2019s Field',
    section: [
      'Beyond building infrastructure, BioCap strengthens seed-system, certification and public\u2013private partnership pipelines so that improved varieties move efficiently and safely to farmers, supporting Rwanda\u2019s goal of becoming a regional hub for crop biotechnology.',
    ],
    url: 'https://biocap-rwanda.afs-rwanda.org/',
    urlLabel: 'biocap-rwanda.afs-rwanda.org',
  },
  {
    id: 'media',
    title: 'Media Hub Gallery',
    category: 'Photo & Story Archive',
    image: activityImage1,
    info: [
      { k: 'Type', v: 'Image gallery' },
      { k: 'Category', v: 'Media & Outreach' },
      { k: 'Covers', v: 'OFAB, BioCap, CMP' },
      { k: 'Updated', v: 'Ongoing' },
      { k: 'Location', v: 'Rwanda' },
    ],
    intro: [
      'The Media Hub Gallery is Alliance for Science Rwanda\u2019s visual record of agricultural biotechnology in action: field trials at Rubona, journalist and youth workshops, stakeholder meetings, project launches and conversations with farmers.',
      'It gives journalists, partners and the public free access to real images from the field and the lab, so that stories about biotechnology in Rwanda are told with accurate, recent visuals.',
    ],
    facts: [
      { n: '3', l: 'Projects documented' },
      { n: '4', l: 'Photo categories' },
      { n: 'Open', l: 'Access for journalists' },
    ],
    challengeTitle: 'Why a Media Hub?',
    challenge: [
      'Coverage of biotechnology often relies on stock photos that say little about what is happening in Rwanda. A dedicated, well-captioned archive helps newsrooms and partners report accurately and helps farmers see the research that is meant to serve them.',
    ],
    checklist: [
      'Field trials and research station visits',
      'Media trainings and OFAB Media Awards',
      'Project launches and review meetings',
      'Farmer and community engagement',
    ],
    sectionTitle: 'Browse the Gallery',
    gallery: [
      { src: station, cap: 'Rubona field trials' },
      { src: activityImage2, cap: 'Media training' },
      { src: activityImage3, cap: 'Stakeholder dialogue' },
      { src: activityImage1, cap: 'Technology transfer' },
      { src: trustedImage, cap: 'Our team' },
      { src: station, cap: 'Cassava research' },
    ],
    url: 'https://gallery.afs-rwanda.org/',
    urlLabel: 'gallery.afs-rwanda.org',
  },
  {
    id: 'cmp',
    title: 'CMP Project',
    category: 'Cassava · Maize · Potato',
    image: station,
    info: [
      { k: 'Lead', v: 'AATF with RAB' },
      { k: 'Category', v: 'Crop Improvement' },
      { k: 'Funder', v: 'Gates Foundation' },
      { k: 'Duration', v: 'Oct 2024 \u2013 Oct 2029' },
      { k: 'Location', v: 'Rubona, Musanze, Nyagatare' },
    ],
    intro: [
      'The Rwanda Agricultural Biotechnology Programme (Cassava, Maize, Potato \u2013 CMP) was launched on 11 October 2024 by RAB and AATF. This five-year, roughly US$10 million programme develops and introduces improved varieties of three staple crops that are resistant to pests, diseases and climate stress.',
      'AATF is the primary grantee and RAB oversees in-country activities, regulatory processes and advocacy. Partners include CIP, CIMMYT, Bayer, the Danforth Center and Michigan State University, with a target of benefiting more than 500,000 Rwandan farm households.',
    ],
    facts: [
      { n: '3', l: 'Staple crops' },
      { n: '~$10M', l: 'Five-year programme' },
      { n: '500K+', l: 'Farm households targeted' },
    ],
    challengeTitle: 'Project Challenge',
    challenge: [
      'Cassava brown streak disease, potato late blight, fall armyworm and drought are among the biggest threats to yields of crops that smallholder families depend on every day. Maize is also a major import cost, so stronger local production supports food security and rural incomes.',
    ],
    checklist: [
      'Cassava resistant to brown streak disease',
      'Late-blight-resistant potato',
      'TELA maize: drought tolerant, pest resistant',
      'Seed multiplication at RAB',
    ],
    sectionTitle: 'Where the Programme Stands',
    section: [
      'As of mid-2026, applications for the release of biotech cassava and potato varieties have been submitted for registration, TELA maize is in final trials, and RAB has started multiplying cassava and potato seed for farmers and seed multipliers. In October 2026, RAB and AATF held a joint annual review and planning meeting for the CMP and BioCap projects.',
    ],
    url: 'https://rabp.aatf-africa.org/about.php',
    urlLabel: 'rabp.aatf-africa.org',
  },
];

/* ─────────────────────────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────────────────────────── */
function ProjectTile({ project, onOpen }) {
  return (
    <button type="button" className="p-tile" onClick={() => onOpen(project)} aria-label={`Open ${project.title}`}>
      <img src={project.image} alt={project.title} />
      <span className="p-tile-label">
        <span className="p-tile-cat">{project.category}</span>
        <span className="p-tile-title">{project.title}</span>
      </span>
    </button>
  );
}

function Hero({ title, image, crumb, description }) {
  return (
    <section className="p-hero">
      <img src={image} alt="" />
      <div className="p-hero-inner">
        <h1 className="p-hero-title">{title}</h1>
        <nav className="p-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&raquo;</span>
          {crumb}
        </nav>
        {description && <p className="p-hero-description">{description}</p>}
      </div>
    </section>
  );
}

function Activities() {
  const [active, setActive] = useState(null);

  const go = (proj) => {
    setActive(proj);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ───────── PROJECT DETAILS VIEW ───────── */
  if (active) {
    const others = projects.filter((p) => p.id !== active.id);

    return (
      <div className="projects-root">
        <Hero
          title="Project Details"
          image={activityImage3}
          crumb={<button type="button" onClick={() => go(null)}>Our Projects</button>}
        />

        <section className="p-detail">
          <div className="p-detail-grid">
            {/* Sidebar */}
            <aside className="p-side">
              <div className="p-info-card">
                <h3>Project Information</h3>
                <dl>
                  {active.info.map((row) => (
                    <div key={row.k} className="p-info-row">
                      <dt>{row.k}:</dt>
                      <dd>{row.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {active.url && (
                <a href={active.url} target="_blank" rel="noopener noreferrer" className="p-site-card">
                  <span className="p-site-text">
                    <small>Official project website</small>
                    <strong>{active.urlLabel}</strong>
                  </span>
                  <span className="p-site-icon"><ExternalLink size={18} /></span>
                </a>
              )}

              <div className="p-cta-card">
                <h3>Science that serves farmers.</h3>
                <p>Interested in working with us on agricultural biotechnology in Rwanda? Let&rsquo;s talk.</p>
                <Link to="/contact" className="p-btn-yellow">
                  Let&rsquo;s Talk <ArrowUpRight size={16} />
                </Link>
              </div>
            </aside>

            {/* Main */}
            <article className="p-main">
              <img className="p-main-img" src={active.image} alt={active.title} />
              <h1>{active.title}</h1>
              {active.intro.map((t, i) => <p key={i}>{t}</p>)}

              <div className="p-facts">
                {active.facts.map((f) => (
                  <div key={f.l} className="p-fact">
                    <strong>{f.n}</strong>
                    <span>{f.l}</span>
                  </div>
                ))}
              </div>

              <h2>{active.challengeTitle}</h2>
              {active.challenge.map((t, i) => <p key={i}>{t}</p>)}

              <ul className="p-checklist">
                {active.checklist.map((c) => (
                  <li key={c}><CheckCircle2 size={18} /> {c}</li>
                ))}
              </ul>

              <h2>{active.sectionTitle}</h2>
              {active.section && active.section.map((t, i) => <p key={i}>{t}</p>)}

              {active.gallery && (
                <div className="p-gallery">
                  {active.gallery.map((g, i) => (
                    <figure key={i}>
                      <img src={g.src} alt={g.cap} />
                      <figcaption>{g.cap}</figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {active.url && (
                <div className="p-ext-row">
                  <a href={active.url} target="_blank" rel="noopener noreferrer" className="p-btn-outline">
                    Explore More on the Project Website <ExternalLink size={16} />
                  </a>
                </div>
              )}
            </article>
          </div>

          {/* Banner */}
          <div className="p-banner">
            <img src={station} alt="" />
            <div className="p-banner-text">
              <small>Get Involved</small>
              <h2>From the lab to the farm, join the conversation.</h2>
            </div>
            <Link to="/contact" className="p-btn-yellow">
              Contact Today <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Other projects */}
          <div className="p-more">
            <h2>More Projects</h2>
            <div className="p-more-grid">
              {others.map((p) => <ProjectTile key={p.id} project={p} onOpen={go} />)}
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ───────── PROJECTS LIST VIEW ───────── */
  return (
    <div className="projects-root">
      <Hero
        title="Our Projects"
        image={activityImage3}
        crumb={<span>Our Projects</span>}
        description="From the OFAB Rwanda forum to the BioCap Centre of Excellence and the CMP crop programme, our projects move agricultural biotechnology from the lab to the policy table to the farm."
      />

      <section className="p-list-section">
        <div className="p-container">
          <div className="p-grid">
            {projects.map((p) => <ProjectTile key={p.id} project={p} onOpen={go} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Activities;