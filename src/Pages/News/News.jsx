import React, { useState, useEffect, useMemo } from "react";
import {
  Search, X, Calendar, Clock, ArrowUpRight, ArrowRight, Download, ChevronLeft, ChevronRight,
  Pause, Play, Mail, MapPin, User, MessageSquare, SendHorizonal, CheckCircle2, ArrowUp, Zap,
  FileText, Camera, Newspaper, Milestone,
} from "lucide-react";
import "./News.css";
import posterImage from "../../assets/image/regulatory-image.jpg";
import introduction from "../../assets/image/lounch-biocap.jpg";
import posterFile from "../../assets/documents/Pacifique x PosterB_small.pdf";

const FALLBACK_IMG = "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80";
const U = (id) => `https://images.unsplash.com/${id}?w=1000&q=75`;

/* ── Sections of the newsroom (the filter) ── */
const CATS = {
  "Policy & Governance": { color: "#0C5088", desc: "Biosafety law, regulation and the public dialogue shaping agricultural biotechnology in Rwanda." },
  "Biotechnology":       { color: "#1E7ACB", desc: "Centres of excellence, new tools and the path from laboratory to farmer's field." },
  "Crop Research":       { color: "#0A7A6B", desc: "Cassava, potato, maize and banana: trials, partners and results." },
  "Food Security":       { color: "#B8741A", desc: "How improved crops and programmes protect harvests and rural incomes." },
  "Events":              { color: "#6B4FA0", desc: "Launches, workshops, review meetings and symposia." },
  "Publications":        { color: "#16324B", desc: "Posters, reports and documents from AfS-Rwanda and partners." },
};
const accentOf = (c) => CATS[c]?.color || "#16324B";

/* ── Stories. Headlines and summaries are written in our own words; each links to its original source. ── */
const CURATED = [
  {
    id: "poster-msu-2026", sortDate: "2026-09-09", category: "Publications", read: 3,
    title: "Rwanda AgriBioTech Implementation and Capacity Building Program",
    excerpt: "Poster presented by AfS-Rwanda at Michigan State University's Global Agriculture Biotechnology Symposium 2026, tracing Rwanda's journey from biosafety policy to biotech crop products and the BioCap-powered capacity behind it.",
    link: posterFile, download: true, fileLabel: "Download poster", fileMeta: "PDF · 3.2 MB", source: "AfS-Rwanda",
    fullName: "Rwanda AgriBioTech Implementation and Capacity Building Program - Poster by AfS-Rwanda at Michigan State University - Global Agriculture Biotechnology Symposium 2026",
    img: posterImage,
  },
  {
    id: "near-release-2026", sortDate: "2026-06-24", category: "Biotechnology", read: 4, source: "The New Times",
    title: "Rwanda moves closer to releasing its first biotech crops",
    excerpt: "Biotech cassava, potato and maize are outperforming conventional varieties in trials. Release applications for cassava and potato have been filed, while TELA maize is in final trials.",
    link: "https://www.newtimes.co.rw/article/36809/news/agriculture/rwanda-nears-release-of-first-biotech-crops",
    img: U("photo-1530836369250-ef72a3f5cda8"),
  },
  {
    id: "rab-aatf-review-2026", sortDate: "2026-10-14", category: "Events", read: 2, source: "RAB",
    title: "RAB and AATF hold joint annual review for the CMP and BioCap projects",
    excerpt: "A two-day meeting on 14 and 15 October 2026 brought partners together to review progress, align plans and strengthen collaboration on agricultural biotechnology in Rwanda.",
    link: "https://www.rab.gov.rw/1-1/news-details/rab-aatf-host-annual-review-and-planning-meeting",
    img: U("photo-1523348837708-15d4a09cfac2"),
  },
  {
    id: "biocap-hub-2025", sortDate: "2025-12-16", category: "Biotechnology", read: 5, source: "The New Times",
    title: "A new Centre of Excellence for crop biotechnology to rise at Rubona",
    excerpt: "The five-year BioCap Project will equip Rwandan scientists in genetic transformation, genome editing, molecular diagnostics and biosafety, starting with potato, cassava and banana.",
    link: "https://allafrica.com/stories/202512160042.html",
    img: introduction,
  },
  {
    id: "iita-biocap-2026", sortDate: "2026-01-16", category: "Crop Research", read: 4, source: "IITA",
    title: "IITA to lead banana gene-editing work within BioCap",
    excerpt: "The institute brings experience in genetic transformation, genome editing and biosafety stewardship to help Rwanda tackle banana bacterial wilt, late blight and cassava brown streak.",
    link: "https://iita.org/news-item/rwanda-launches-biocap-project-with-iita-as-key-biotechnology-partner/",
    img: U("photo-1625246333195-78d9c38ad449"),
  },
  {
    id: "danforth-cmp-2025", sortDate: "2025-01-07", category: "Crop Research", read: 4, source: "Danforth Center",
    title: "International partnership targets pest- and disease-resistant staple crops",
    excerpt: "A public-private collaboration coordinated by AATF and RAB aims to benefit more than 500,000 Rwandan farm households through improved cassava, maize and potato.",
    link: "https://www.danforthcenter.org/news/international-collaboration-aims-to-develop-high-yielding-pest-and-disease-resistant-cassava-maize-and-potatoes/",
    img: U("photo-1500382017468-9049fed747ef"),
  },
  {
    id: "cmp-launch-2024", sortDate: "2024-10-14", category: "Food Security", read: 5, source: "The New Times",
    title: "Inside the five-year programme for cassava, maize and potato",
    excerpt: "Launched on 11 October 2024 by RAB and AATF, the programme targets cassava brown streak disease, potato late blight, fall armyworm and drought to lift yields for smallholders.",
    link: "https://www.newtimes.co.rw/article/20907/news/agriculture/inside-rwandas-new-rwf13bn-agri-biotech-programme",
    img: U("photo-1574943320219-553eb213f72d"),
  },
  {
    id: "aatf-interview-2025", sortDate: "2025-11-29", category: "Policy & Governance", read: 6, source: "The New Times",
    title: "AATF chief: Rwanda moved fast once its biosafety law was adopted",
    excerpt: "In an interview at the OFAB Africa Media Awards, the executive director says improved cassava and TELA maize could reach farmers by 2029, with GM banana to follow.",
    link: "https://www.newtimes.co.rw/article/31593/news/agriculture/aatf-boss-on-rwandas-gm-banana-drive-africas-agri-biotech-future",
    img: U("photo-1532094349884-543bc11b234d"),
  },
  {
    id: "ofab-expansion-2021", sortDate: "2021-10-28", category: "Policy & Governance", read: 4, source: "Alliance for Science",
    title: "Rwanda joins seven African countries with its own OFAB chapter",
    excerpt: "The chapter, hosted by RAB, creates an open platform to close information gaps and address myths about agricultural biotechnology.",
    link: "https://allianceforscience.org/blog/2021/10/rwanda-embraces-biotech-through-ofab-expansion",
    img: U("photo-1464226184884-fa280b87c399"),
  },
  {
    id: "ofab-launch-2021", sortDate: "2021-10-27", category: "Policy & Governance", read: 3, source: "RAB",
    title: "Minister of Agriculture officially launches OFAB Rwanda",
    excerpt: "At the launch in Kigali, the Minister described biotechnology as a key tool for tackling climate change, pests and diseases, and shrinking land.",
    link: "https://www.rab.gov.rw/1-1/news-details/the-minister-of-agriculture-and-animal-resources-officiate-ofab-rwanda-chapter-launch",
    img: U("photo-1523348837708-15d4a09cfac2"),
  },
];

const MILESTONES = [
  ["2006", "OFAB founded by AATF"],
  ["27 Oct 2021", "OFAB Rwanda Chapter launched in Kigali"],
  ["11 Oct 2024", "Cassava, Maize, Potato (CMP) programme launched"],
  ["15 Dec 2025", "BioCap launched at RAB Rubona"],
  ["14-15 Oct 2026", "Joint annual review of CMP and BioCap"],
];

const MEDIA_TILES = [
  ["Field trials", "photo-1500382017468-9049fed747ef"],
  ["Media training", "photo-1523348837708-15d4a09cfac2"],
  ["Stakeholder dialogue", "photo-1532094349884-543bc11b234d"],
  ["Project launches", "photo-1574943320219-553eb213f72d"],
];

const CONTACT_DETAILS = [
  { Icon: Mail, label: "desk@ofabrwanda.org" },
  { Icon: MapPin, label: "Kigali, Rwanda" },
  { Icon: Clock, label: "Replies within 2 business days" },
];

const fmtDate = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const prep = (arr) =>
  arr
    .map((p) => ({ ...p, accent: accentOf(p.category), date: fmtDate(p.sortDate), read: p.read || 4 }))
    .sort((a, b) => new Date(b.sortDate || 0) - new Date(a.sortDate || 0));
const INITIAL = prep(CURATED);

/* ── small building blocks ── */
const Img = ({ src, alt = "", ...rest }) => (
  <img src={src} alt={alt} loading="lazy"
    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }} {...rest} />
);

function PostLink({ post, className, children }) {
  const external = post.link.startsWith("http");
  return (
    <a href={post.link} className={className}
      target={external ? "_blank" : "_self"} rel={external ? "noopener noreferrer" : undefined}
      {...(post.download ? { download: post.fullName ? `${post.fullName}.pdf` : true, title: post.fullName } : {})}>
      {children}
    </a>
  );
}

const Kicker = ({ post }) => <span className="nw-kicker" style={{ color: post.accent }}>{post.category}</span>;
const Meta = ({ post }) => (
  <span className="nw-meta">
    {post.source && <b>{post.source}</b>}
    <span><Calendar size={11} /> {post.date}</span>
    <span><Clock size={11} /> {post.read} min</span>
  </span>
);

function Story({ post, variant = "card" }) {
  return (
    <PostLink post={post} className={`nw-story nw-story--${variant}`}>
      {variant !== "text" && <div className="nw-story__img"><Img src={post.img} alt={post.title} /></div>}
      <div className="nw-story__body">
        <Kicker post={post} />
        <h3 className="nw-story__title">{post.title}</h3>
        {(variant === "card" || variant === "hero" || variant === "wide") && <p className="nw-story__excerpt">{post.excerpt}</p>}
        <Meta post={post} />
        {post.download && <span className="nw-story__dl"><Download size={13} /> {post.fileLabel} · {post.fileMeta}</span>}
      </div>
    </PostLink>
  );
}

const Head = ({ title, Icon, action }) => (
  <div className="nw-head">
    <h2 className="nw-head__title">{Icon && <Icon size={17} />} {title}</h2>
    <span className="nw-head__rule" />
    {action}
  </div>
);

/* ═══════════════════════════ PAGE ═══════════════════════════ */
export default function News() {
  const [items, setItems] = useState(INITIAL);
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [newestFirst, setNewestFirst] = useState(true);
  const [visible, setVisible] = useState(9);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [sub, setSub] = useState({ email: "", done: false });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  /* live articles from the API are merged with the curated stories */
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/blogs/public");
        if (!res.ok) return;
        const data = await res.json();
        const blogs = data.data || data;
        if (Array.isArray(blogs) && blogs.length) {
          const mapped = blogs.map((b) => ({
            id: b._id || b.slug, sortDate: b.publishedAt || "2026-01-01",
            category: b.tag || "Crop Research", title: b.title,
            excerpt: b.excerpt || "No summary provided.", link: `/Stewardship-News/${b.slug}`,
            img: b.img || FALLBACK_IMG, source: "AfS-Rwanda",
          }));
          setItems(prep([...CURATED, ...mapped]));
        }
      } catch { /* keep curated stories */ }
    })();
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setVisible(9); }, [cat, query, newestFirst]);

  const counts = useMemo(() => {
    const m = {};
    items.forEach((p) => { m[p.category] = (m[p.category] || 0) + 1; });
    return m;
  }, [items]);
  const catList = [
    ...Object.keys(CATS).filter((c) => counts[c]),
    ...Object.keys(counts).filter((c) => !CATS[c]),
  ];

  const filtering = cat !== "All" || query.trim() !== "";
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((p) =>
      (cat === "All" || p.category === cat) &&
      (!q || (p.title + " " + p.excerpt + " " + (p.source || "")).toLowerCase().includes(q)));
    return newestFirst ? list : [...list].reverse();
  }, [items, cat, query, newestFirst]);

  const lead = items.slice(0, 4);
  const cur = lead[slide % Math.max(lead.length, 1)] || items[0];

  useEffect(() => {
    if (paused || lead.length < 2 || filtering) return;
    const t = setInterval(() => setSlide((s) => (s + 1) % lead.length), 6500);
    return () => clearInterval(t);
  }, [paused, lead.length, filtering]);

  const pick = (c) => {
    setCat(c); setQuery(""); setSearchOpen(false);
    document.getElementById("nw-content")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const ticker = items.slice(0, 8);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    setTimeout(() => {
      setSending(false); setSubmitted(true); setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    }, 800);
  };

  return (
    <div className="nw-root">
      {/* ── TOP BAR ── */}
      <div className="nw-topbar">
        <div className="nw-wrap nw-topbar__row">
          <span>{today}</span>
          <span className="nw-topbar__links">
            <a href="https://gallery.afs-rwanda.org/" target="_blank" rel="noopener noreferrer">Media Hub</a>
            <a href="https://www.ofabrwanda.rw/" target="_blank" rel="noopener noreferrer">OFAB Rwanda</a>
            <a href="https://biocap-rwanda.afs-rwanda.org/" target="_blank" rel="noopener noreferrer">BioCap</a>
          </span>
        </div>
      </div>

      {/* ── MASTHEAD ── */}
      <header className="nw-mast">
        <div className="nw-wrap nw-mast__row">
          <button type="button" className="nw-brand" onClick={() => { setCat("All"); setQuery(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            <span className="nw-brand__name">AfS-Rwanda <em>Newsroom</em></span>
            <span className="nw-brand__tag">Science communication &amp; documentation</span>
          </button>
          <div className="nw-mast__tools">
            {searchOpen ? (
              <label className="nw-search">
                <Search size={15} />
                <input autoFocus type="search" value={query} placeholder="Search stories, sources, topics"
                  onChange={(e) => setQuery(e.target.value)} />
                <button type="button" aria-label="Close search" onClick={() => { setSearchOpen(false); setQuery(""); }}><X size={15} /></button>
              </label>
            ) : (
              <button type="button" className="nw-iconbtn" aria-label="Search" onClick={() => setSearchOpen(true)}><Search size={17} /></button>
            )}
            <a href="#nw-subscribe" className="nw-btn nw-btn--sm">Subscribe</a>
          </div>
        </div>
      </header>

      {/* ── SECTION NAV (FILTER) ── */}
      <nav className="nw-nav" aria-label="Sections">
        <div className="nw-wrap nw-nav__row">
          <button type="button" className={`nw-nav__item ${cat === "All" && !query ? "on" : ""}`} onClick={() => pick("All")}>Home</button>
          {catList.map((c) => (
            <button key={c} type="button" className={`nw-nav__item ${cat === c ? "on" : ""}`}
              style={{ "--c": accentOf(c) }} onClick={() => pick(c)}>
              {c} <small>{counts[c]}</small>
            </button>
          ))}
        </div>
      </nav>

      {/* ── TICKER ── */}
      <div className="nw-ticker-bar">
        <div className="nw-wrap nw-ticker-row">
          <span className="nw-ticker-label"><Zap size={12} /> Latest</span>
          <div className="nw-ticker">
            <div className="nw-ticker__track">
              {[...ticker, ...ticker].map((p, i) => (
                <PostLink key={i} post={p} className="nw-ticker__item">{p.title}</PostLink>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div id="nw-content" />

      {/* ═════════ FILTERED / SEARCH VIEW ═════════ */}
      {filtering ? (
        <main className="nw-wrap nw-results">
          <div className="nw-crumb">
            <button type="button" onClick={() => pick("All")}>Home</button> <span>/</span>{" "}
            <b>{query ? "Search" : cat}</b>
          </div>
          <header className="nw-results__head" style={{ "--c": query ? "#0C5088" : accentOf(cat) }}>
            <div>
              <h1>{query ? <>Results for &ldquo;{query}&rdquo;</> : cat}</h1>
              <p>{query ? `${results.length} ${results.length === 1 ? "story" : "stories"} found.` : CATS[cat]?.desc}</p>
            </div>
            <div className="nw-results__tools">
              <span className="nw-count">{results.length} {results.length === 1 ? "story" : "stories"}</span>
              <select value={newestFirst ? "new" : "old"} onChange={(e) => setNewestFirst(e.target.value === "new")} aria-label="Sort stories">
                <option value="new">Newest first</option>
                <option value="old">Oldest first</option>
              </select>
              <button type="button" className="nw-btn nw-btn--ghost nw-btn--sm" onClick={() => pick("All")}><X size={14} /> Clear</button>
            </div>
          </header>

          {results.length === 0 ? (
            <p className="nw-empty">No stories match. Try another section or clear the search.</p>
          ) : (
            <>
              <Story post={results[0]} variant="hero" />
              <div className="nw-grid3">
                {results.slice(1, visible).map((p) => <Story key={p.id} post={p} variant="card" />)}
              </div>
              {results.length > visible && (
                <button type="button" className="nw-more" onClick={() => setVisible((v) => v + 6)}>
                  Load more stories ({results.length - visible} left)
                </button>
              )}
            </>
          )}
        </main>
      ) : (
      /* ═════════ NEWSPAPER HOME ═════════ */
        <main>
          {/* top fold */}
          <section className="nw-wrap nw-fold">
            <aside className="nw-fold__latest">
              <Head title="Latest" Icon={Newspaper} />
              {items.slice(1, 5).map((p) => <Story key={p.id} post={p} variant="row" />)}
            </aside>

            <article className="nw-lead" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
              {lead.map((p, i) => (
                <div key={p.id} className={`nw-lead__slide ${i === slide ? "on" : ""}`} aria-hidden={i !== slide}>
                  <Img src={p.img} />
                </div>
              ))}
              <div className="nw-lead__shade" />
              <div className="nw-lead__ctrl">
                <button type="button" aria-label="Previous" onClick={() => setSlide((s) => (s - 1 + lead.length) % lead.length)}><ChevronLeft size={17} /></button>
                <button type="button" aria-label={paused ? "Play" : "Pause"} onClick={() => setPaused((v) => !v)}>{paused ? <Play size={13} /> : <Pause size={13} />}</button>
                <button type="button" aria-label="Next" onClick={() => setSlide((s) => (s + 1) % lead.length)}><ChevronRight size={17} /></button>
              </div>
              <div className="nw-lead__body" key={cur.id}>
                <span className="nw-lead__tag" style={{ background: cur.accent }}>{cur.category}</span>
                <h1>{cur.title}</h1>
                <p>{cur.excerpt}</p>
                <div className="nw-lead__foot">
                  <Meta post={cur} />
                  <PostLink post={cur} className="nw-btn nw-btn--sm">
                    {cur.download ? <>{cur.fileLabel} <Download size={14} /></> : <>Read story <ArrowUpRight size={14} /></>}
                  </PostLink>
                </div>
                <div className="nw-dots">
                  {lead.map((p, i) => <button key={p.id} type="button" className={i === slide ? "on" : ""} aria-label={`Story ${i + 1}`} onClick={() => setSlide(i)} />)}
                </div>
              </div>
            </article>

            <aside className="nw-fold__picks">
              <Head title="Editor's picks" />
              <ol className="nw-picks">
                {items.slice(0, 6).map((p, i) => (
                  <li key={p.id}>
                    <span className="nw-picks__n">{String(i + 1).padStart(2, "0")}</span>
                    <PostLink post={p} className="nw-picks__link">
                      <Kicker post={p} />
                      <strong>{p.title}</strong>
                    </PostLink>
                  </li>
                ))}
              </ol>
            </aside>
          </section>

          {/* featured band */}
          <section className="nw-wrap nw-section">
            <Head title="Featured stories" />
            <div className="nw-grid3">
              {items.slice(4, 7).map((p) => <Story key={p.id} post={p} variant="card" />)}
            </div>
          </section>

          {/* main + sidebar */}
          <section className="nw-wrap nw-main">
            <div>
              <Head title="More top stories" />
              <div className="nw-list">
                {items.slice(7).concat(items.slice(0, 3)).slice(0, 6).map((p) => <Story key={p.id} post={p} variant="wide" />)}
              </div>
            </div>

            <aside className="nw-side">
              <div className="nw-widget">
                <h3 className="nw-widget__title"><FileText size={15} /> Documents &amp; publications</h3>
                {items.filter((p) => p.download).map((p) => (
                  <PostLink key={p.id} post={p} className="nw-doc">
                    <span className="nw-doc__icon"><FileText size={20} /></span>
                    <span><strong>{p.title}</strong><small>{p.fileMeta}</small></span>
                    <Download size={16} />
                  </PostLink>
                ))}
                <button type="button" className="nw-textbtn" onClick={() => pick("Publications")}>All publications <ArrowRight size={13} /></button>
              </div>

              <div className="nw-widget">
                <h3 className="nw-widget__title"><Milestone size={15} /> Programme milestones</h3>
                <ol className="nw-timeline">
                  {MILESTONES.map(([d, t]) => (<li key={d}><b>{d}</b><span>{t}</span></li>))}
                </ol>
              </div>

              <div className="nw-widget nw-widget--news" id="nw-subscribe">
                <h3 className="nw-widget__title">Weekly newsletter</h3>
                {sub.done ? (
                  <p className="nw-sub-ok"><CheckCircle2 size={16} /> You&rsquo;re subscribed. Watch your inbox.</p>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); if (sub.email) setSub({ email: "", done: true }); }}>
                    <p>Biotech news and stewardship updates, once a week.</p>
                    <input type="email" required value={sub.email} placeholder="Your email" onChange={(e) => setSub({ ...sub, email: e.target.value })} />
                    <button type="submit">Subscribe</button>
                  </form>
                )}
              </div>
            </aside>
          </section>

          {/* category sections */}
          <section className="nw-wrap nw-section">
            <div className="nw-blocks">
              {catList.map((c) => {
                const list = items.filter((p) => p.category === c).slice(0, 4);
                if (!list.length) return null;
                return (
                  <div key={c} className="nw-block" style={{ "--c": accentOf(c) }}>
                    <div className="nw-block__head">
                      <h2>{c}</h2>
                      <button type="button" onClick={() => pick(c)}>View all <ArrowRight size={13} /></button>
                    </div>
                    <Story post={list[0]} variant="card" />
                    {list.slice(1).map((p) => <Story key={p.id} post={p} variant="text" />)}
                  </div>
                );
              })}
            </div>
          </section>

          {/* media hub */}
          <section className="nw-media">
            <div className="nw-wrap">
              <Head title="From the Media Hub" Icon={Camera}
                action={<a className="nw-btn nw-btn--sm nw-btn--light" href="https://gallery.afs-rwanda.org/" target="_blank" rel="noopener noreferrer">Open gallery <ArrowUpRight size={14} /></a>} />
              <div className="nw-media__grid">
                {MEDIA_TILES.map(([label, id]) => (
                  <a key={label} className="nw-tile" href="https://gallery.afs-rwanda.org/" target="_blank" rel="noopener noreferrer">
                    <Img src={U(id)} alt={label} />
                    <span className="nw-tile__shade" />
                    <span className="nw-tile__label">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ── CONTACT ── */}
      <section id="contact" className="nw-contact">
        <div className="nw-wrap nw-contact__grid">
          <div className="nw-contact__info">
            <h2>Get in touch with our team</h2>
            <p>Questions about biotechnology research, media partnerships or stewardship events? Our communication officers are ready to help.</p>
            <ul>{CONTACT_DETAILS.map(({ Icon, label }) => (<li key={label}><span><Icon size={17} /></span>{label}</li>))}</ul>
          </div>
          <div className="nw-contact__card">
            {submitted ? (
              <div className="nw-success"><CheckCircle2 size={34} /><h3>Message received</h3><p>Thank you for reaching out. Our communication officer will respond shortly.</p></div>
            ) : (
              <form onSubmit={handleSubmit} className="nw-form">
                <label>Full name
                  <div className="nw-field"><User size={15} /><input type="text" required value={form.name} placeholder="e.g. Dr. Jean Paul" onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                </label>
                <label>Email address
                  <div className="nw-field"><Mail size={15} /><input type="email" required value={form.email} placeholder="name@institution.rw" onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
                </label>
                <label>Message
                  <div className="nw-field nw-field--area"><MessageSquare size={15} /><textarea required rows={4} value={form.message} placeholder="How can we assist your research or media publication?" onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
                </label>
                <button type="submit" disabled={sending} className="nw-submit"><SendHorizonal size={15} /> {sending ? "Sending..." : "Submit inquiry"}</button>
              </form>
            )}
          </div>
        </div>
      </section>

      {showTop && (
        <button type="button" className="nw-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={18} /></button>
      )}
    </div>
  );
}