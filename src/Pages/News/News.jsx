import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  MapPin, Users, Mic2, Coffee, Calendar, ArrowUpRight, Download, Newspaper, Mail, User,
  MessageSquare, SendHorizonal, CheckCircle2, Clock, Flame, TrendingUp, ChevronLeft,
  ChevronRight, Search, Bookmark, X, ArrowUp, Zap, Play, Pause, Hash,
} from "lucide-react";
import "./News.css";
import posterImage from "../../assets/image/regulatory-image.jpg";
import introduction from "../../assets/image/lounch-biocap.jpg";
import posterFile from "../../assets/documents/Pacifique x PosterB_small.pdf";

const FALLBACK_IMG = "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80";
const U = (id) => `https://images.unsplash.com/${id}?w=900&q=75`;

const CATEGORY_ACCENTS = {
  "Research Poster": "#0C5088",
  "GMO & Policy": "#0C5088",
  "Crop Research": "#16324B",
  "Biotech Advocacy": "#2E9BF0",
  "Agri-Innovation": "#083A63",
  "Food Security": "#1E7ACB",
  "Biosafety": "#0A6E8A",
};
const DEFAULT_ACCENT = "#16324B";

const afsRwandaNewsData = [
  {
    id: "poster-msu-2026",
    date: "09 September, 2026",
    sortDate: "2026-09-09",
    category: "Research Poster",
    title: "Rwanda AgriBioTech Implementation and Capacity Building Program",
    excerpt:
      "Poster by AfS-Rwanda at Michigan State University, Global Agriculture Biotechnology Symposium 2026, tracing Rwanda's journey from biosafety policy to biotech crop products and the BioCap-powered capacity behind it.",
    link: posterFile,
    download: true,
    fileLabel: "Download Poster",
    fileMeta: "PDF · 3.2 MB",
    fullName:
      "Rwanda AgriBioTech Implementation and Capacity Building Program - Poster by AfS-Rwanda at Michigan State University - Global Agriculture Biotechnology Symposium 2026",
    accent: CATEGORY_ACCENTS["Research Poster"],
    img: posterImage,
  },
];

/* Placeholder stories shown until live articles load. Replace with real content. */
const SAMPLES = [
  ["s1", "2026-11-28", "Crop Research", "Drought-tolerant maize trials show promising yields across Eastern Province", "Farmers and researchers report stronger harvests in confined field trials, raising hopes for resilient maize varieties in a changing climate.", "photo-1500382017468-9049fed747ef", 4],
  ["s2", "2026-11-24", "GMO & Policy", "What Rwanda's biosafety framework means for new crop approvals", "A plain-language guide to how applications are reviewed, who decides, and how the public can take part in the process.", "photo-1532094349884-543bc11b234d", 6],
  ["s3", "2026-11-20", "Biotech Advocacy", "Science journalists train to report on biotechnology with confidence", "A three-day workshop in Kigali equipped reporters with tools to verify claims, interview scientists and explain complex topics simply.", "photo-1523348837708-15d4a09cfac2", 3],
  ["s4", "2026-11-15", "Agri-Innovation", "Smallholder farmers adopt digital tools to plan the planting season", "Mobile advisories now give farmers weather alerts, input prices and seed guidance straight to their phones.", "photo-1574943320219-553eb213f72d", 5],
  ["s5", "2026-11-09", "Food Security", "Improved cassava varieties could cut losses from disease", "Disease-resistant planting material is reaching cooperatives, with early reports pointing to steadier household incomes.", "photo-1530836369250-ef72a3f5cda8", 4],
  ["s6", "2026-11-02", "Biosafety", "Inside the lab: how biosafety officers monitor field trials", "From permits to post-harvest checks, a look at the routine that keeps research safe, transparent and accountable.", "photo-1464226184884-fa280b87c399", 7],
  ["s7", "2026-10-26", "Crop Research", "Banana research network shares progress on pest resistance", "Regional scientists compare notes on breeding for resistance to wilt and pests that threaten a staple crop.", "photo-1625246333195-78d9c38ad449", 5],
  ["s8", "2026-10-18", "GMO & Policy", "Youth voices: students debate the future of food technology", "University students joined a public forum to question experts about safety, labelling and farmer choice.", "photo-1523348837708-15d4a09cfac2", 3],
  ["s9", "2026-10-10", "Agri-Innovation", "Seed systems: getting quality varieties to remote villages", "Community seed agents are closing the last-mile gap between breeders and farmers.", "photo-1500382017468-9049fed747ef", 4],
].map(([id, sortDate, category, title, excerpt, img, read]) => ({
  id, sortDate, category, title, excerpt, img: U(img), read, sample: true, link: "#",
  accent: CATEGORY_ACCENTS[category] || DEFAULT_ACCENT,
}));

const stats = [
  { Icon: MapPin, label: "RABP-CMP", sub: "Communication and documentation of project" },
  { Icon: Users, label: "OFAB Chapter", sub: "AATF & RAB Network" },
  { Icon: Mic2, label: "RMC", sub: "Science Communication" },
  { Icon: Coffee, label: "BioCap Rwanda", sub: "Biotech communication and stewardship" },
];

const CONTACT_DETAILS = [
  { Icon: Mail, label: "desk@ofabrwanda.org" },
  { Icon: MapPin, label: "Kigali, Rwanda" },
  { Icon: Clock, label: "Replies within 2 business days" },
];

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const prep = (items) =>
  items
    .map((p) => ({ ...p, date: p.date || fmtDate(p.sortDate), read: p.read || 4 }))
    .sort((a, b) => new Date(b.sortDate || 0) - new Date(a.sortDate || 0));

const INITIAL = prep([...afsRwandaNewsData, ...SAMPLES]);

function PostLink({ post, className, children, onQuick }) {
  if (post.sample) {
    return <button type="button" className={className} onClick={() => onQuick(post)}>{children}</button>;
  }
  const external = post.link.startsWith("http");
  return (
    <a
      href={post.link}
      target={external ? "_blank" : "_self"}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
      {...(post.download ? { download: post.fullName ? `${post.fullName}.pdf` : true, title: post.fullName } : {})}
    >
      {children}
    </a>
  );
}

const Img = ({ src, alt = "", ...rest }) => (
  <img src={src} alt={alt} loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }} {...rest} />
);
const Chip = ({ post }) => <span className="nz-chip" style={{ backgroundColor: post.accent }}>{post.category}</span>;
const Meta = ({ post }) => (
  <span className="nz-meta"><Calendar size={12} /> {post.date}<i /><Clock size={12} /> {post.read} min read</span>
);
const SectionHead = ({ title, Icon, light, children }) => (
  <div className={`nz-head ${light ? "nz-head--light" : ""}`}>
    <h2 className="nz-head__title">{Icon && <Icon size={18} />} {title}</h2>
    <span className="nz-head__rule" />
    {children}
  </div>
);

export default function News() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [newsItems, setNewsItems] = useState(INITIAL);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(5);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [saved, setSaved] = useState([]);
  const [onlySaved, setOnlySaved] = useState(false);
  const [quick, setQuick] = useState(null);
  const [showTop, setShowTop] = useState(false);
  const [sub, setSub] = useState({ email: "", done: false });
  const trendRef = useRef(null);
  const trendPaused = useRef(false);
  const breakRef = useRef(null);
  const breakPaused = useRef(false);

  useEffect(() => {
    async function fetchLiveNews() {
      try {
        const res = await fetch("/api/blogs/public");
        if (res.ok) {
          const data = await res.json();
          const blogs = data.data || data;
          if (Array.isArray(blogs) && blogs.length > 0) {
            const mapped = blogs.map((b) => ({
              id: b._id || b.slug,
              date: b.publishedAt ? fmtDate(b.publishedAt) : "Recently",
              sortDate: b.publishedAt || null,
              category: b.tag || "Crop Research",
              title: b.title,
              excerpt: b.excerpt || "No summary provided.",
              link: `/Stewardship-News/${b.slug}`,
              accent: CATEGORY_ACCENTS[b.tag] || DEFAULT_ACCENT,
              img: b.img || FALLBACK_IMG,
            }));
            // live articles replace the placeholder stories
            setNewsItems(prep([...afsRwandaNewsData, ...mapped]));
          }
        }
      } catch { /* keep placeholders */ }
    }
    fetchLiveNews();
  }, []);

  const hero = newsItems.slice(0, 4);

  useEffect(() => {
    if (paused || hero.length < 2) return;
    const t = setInterval(() => setSlide((s) => (s + 1) % hero.length), 6000);
    return () => clearInterval(t);
  }, [paused, hero.length]);

  // auto-slide the trending row (pauses on hover/focus/touch, honours reduced motion)
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => { if (!trendPaused.current) scrollTrend(1); }, 3500);
    const b = setInterval(() => { if (!breakPaused.current) scrollBreak(1); }, 3000);
    return () => { clearInterval(t); clearInterval(b); };
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setQuick(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => { setVisible(5); }, [activeTab, query, onlySaved]);

  const categories = useMemo(() => {
    const m = {};
    newsItems.forEach((p) => { m[p.category] = (m[p.category] || 0) + 1; });
    return m;
  }, [newsItems]);
  const tabs = ["All", ...Object.keys(categories)];

  const filtered = newsItems.filter((p) =>
    (activeTab === "All" || p.category === activeTab) &&
    (!onlySaved || saved.includes(p.id)) &&
    (!query || (p.title + p.excerpt).toLowerCase().includes(query.toLowerCase()))
  );
  const shown = filtered.slice(0, visible);

  const toggleSave = (id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const go = (d) => setSlide((s) => (s + d + hero.length) % hero.length);
  const slideRow = (ref, d) => {
    const el = ref.current;
    if (!el || !el.firstElementChild) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 20;
    const step = el.firstElementChild.getBoundingClientRect().width + gap;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (d > 0 && end) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (d < 0 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: d * step, behavior: "smooth" });
  };
  const scrollTrend = (d) => slideRow(trendRef, d);
  const scrollBreak = (d) => slideRow(breakRef, d);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    }, 800);
  };

  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const cur = hero[slide] || hero[0];
  const ticker = newsItems.slice(0, 8);

  return (
    <div className="nz-root">
      {/* ── EDITION BAR + TICKER ── */}
      <div className="nz-edition">
        <div className="nz-wrap nz-edition__row">
          <span className="nz-edition__date">{today}</span>
          <span className="nz-edition__label"><Zap size={13} /> Latest</span>
          <div className="nz-ticker" aria-label="Latest headlines">
            <div className="nz-ticker__track">
              {[...ticker, ...ticker].map((p, i) => (
                <button key={i} type="button" onClick={() => (p.sample ? setQuick(p) : window.open(p.link, "_self"))}>{p.title}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── LEAD SLIDER ── */}
      <section className="nz-lead" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="nz-wrap nz-lead__grid">
          <article className="nz-lead__main">
            {hero.map((p, i) => (
              <div key={p.id} className={`nz-slide ${i === slide ? "on" : ""}`} aria-hidden={i !== slide}>
                <Img src={p.img || introduction} />
              </div>
            ))}
            <div className="nz-lead__shade" />
            <div className="nz-lead__ctrl">
              <button type="button" onClick={() => go(-1)} aria-label="Previous story"><ChevronLeft size={18} /></button>
              <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next story"><ChevronRight size={18} /></button>
            </div>
            <div className="nz-lead__body" key={cur.id}>
              <div className="nz-chips"><Chip post={cur} /><span className="nz-chip nz-chip--ghost">Featured</span></div>
              <h1 className="nz-lead__title">{cur.title}</h1>
              <p className="nz-lead__excerpt">{cur.excerpt}</p>
              <div className="nz-lead__foot">
                <Meta post={cur} />
                <PostLink post={cur} onQuick={setQuick} className="nz-btn">
                  {cur.download ? <>{cur.fileLabel || "Download"} <Download size={14} /></> : <>Read story <ArrowUpRight size={14} /></>}
                </PostLink>
              </div>
              <div className="nz-dots">
                {hero.map((p, i) => (
                  <button key={p.id} type="button" className={i === slide ? "on" : ""} onClick={() => setSlide(i)} aria-label={`Go to story ${i + 1}`} />
                ))}
              </div>
            </div>
          </article>

          <aside className="nz-upnext">
            <p className="nz-upnext__label">Up next</p>
            {hero.map((p, i) => (
              <button key={p.id} type="button" className={`nz-upnext__item ${i === slide ? "on" : ""}`} onClick={() => setSlide(i)}>
                <Img src={p.img} />
                <span className="nz-upnext__text"><Chip post={p} /><strong>{p.title}</strong></span>
              </button>
            ))}
          </aside>
        </div>
      </section>

      {/* ── BREAKING ── */}
      <section className="nz-breaking">
        <div
          className="nz-wrap"
          onMouseEnter={() => (breakPaused.current = true)}
          onMouseLeave={() => (breakPaused.current = false)}
          onFocus={() => (breakPaused.current = true)}
          onBlur={() => (breakPaused.current = false)}
          onTouchStart={() => (breakPaused.current = true)}
          onTouchEnd={() => setTimeout(() => (breakPaused.current = false), 4000)}
        >
          <SectionHead title="Breaking news" light>
            <div className="nz-arrows nz-arrows--light">
              <button type="button" onClick={() => scrollBreak(-1)} aria-label="Scroll left"><ChevronLeft size={16} /></button>
              <button type="button" onClick={() => scrollBreak(1)} aria-label="Scroll right"><ChevronRight size={16} /></button>
            </div>
          </SectionHead>
          <div className="nz-breaking__row" ref={breakRef}>
            {newsItems.slice(1, 10).map((p) => (
              <PostLink key={p.id} post={p} onQuick={setQuick} className="nz-breaking__tile">
                <Img src={p.img} />
                <span className="nz-breaking__shade" />
                <span className="nz-breaking__text">
                  <Chip post={p} /><strong>{p.title}</strong><small>{p.date}</small>
                </span>
              </PostLink>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRENDING CAROUSEL ── */}
      <section className="nz-wrap nz-section">
        <div
          className="nz-trending"
          onMouseEnter={() => (trendPaused.current = true)}
          onMouseLeave={() => (trendPaused.current = false)}
          onFocus={() => (trendPaused.current = true)}
          onBlur={() => (trendPaused.current = false)}
          onTouchStart={() => (trendPaused.current = true)}
          onTouchEnd={() => setTimeout(() => (trendPaused.current = false), 4000)}
        >
          <SectionHead title="Trending this week" Icon={TrendingUp}>
            <div className="nz-arrows">
              <button type="button" onClick={() => scrollTrend(-1)} aria-label="Scroll left"><ChevronLeft size={16} /></button>
              <button type="button" onClick={() => scrollTrend(1)} aria-label="Scroll right"><ChevronRight size={16} /></button>
            </div>
          </SectionHead>
          <div className="nz-trending__row" ref={trendRef}>
            {newsItems.slice(0, 8).map((p, i) => (
              <article key={p.id} className="nz-trend">
                <PostLink post={p} onQuick={setQuick} className="nz-trend__media">
                  <Img src={p.img} alt={p.title} />
                  <span className="nz-trend__num">{i + 1}</span>
                </PostLink>
                <Chip post={p} />
                <h3 className="nz-trend__title">{p.title}</h3>
                <Meta post={p} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── POPULAR TOPICS ── */}
      <section className="nz-wrap nz-section">
        <SectionHead title="Popular topics" Icon={Hash} />
        <div className="nz-topics">
          {Object.entries(categories).map(([name, n]) => {
            const sample = newsItems.find((p) => p.category === name);
            return (
              <button key={name} type="button" className={`nz-topic ${activeTab === name ? "on" : ""}`}
                onClick={() => { setActiveTab(name); document.getElementById("articles")?.scrollIntoView({ behavior: "smooth" }); }}>
                <Img src={sample.img} />
                <span className="nz-topic__shade" />
                <span className="nz-topic__text"><strong>{name}</strong><small>{n} {n === 1 ? "post" : "posts"}</small></span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── FEED + SIDEBAR ── */}
      <main id="articles" className="nz-wrap nz-main">
        <div className="nz-main__feed">
          <SectionHead title="What's new" Icon={Newspaper} />

          <div className="nz-tools">
            <label className="nz-search">
              <Search size={15} />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search stories" />
              {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={14} /></button>}
            </label>
            <button type="button" className={`nz-saved ${onlySaved ? "on" : ""}`} onClick={() => setOnlySaved((v) => !v)}>
              <Bookmark size={14} /> Saved ({saved.length})
            </button>
          </div>

          <div className="nz-tabs">
            {tabs.map((t) => (
              <button key={t} type="button" onClick={() => setActiveTab(t)} className={`nz-tab ${activeTab === t ? "active" : ""}`}>{t}</button>
            ))}
          </div>

          {shown.length === 0 ? (
            <p className="nz-empty">No stories match. Try another topic or clear the search.</p>
          ) : (
            <div className="nz-cards">
              {shown.map((p, i) => (
                <article key={p.id} className={`nz-card ${i === 0 ? "nz-card--wide" : ""}`}>
                  <div className="nz-card__media">
                    <Img src={p.img} alt={p.title} />
                    <span className="nz-card__chip"><Chip post={p} /></span>
                    <button type="button" className={`nz-card__save ${saved.includes(p.id) ? "on" : ""}`} onClick={() => toggleSave(p.id)}
                      aria-pressed={saved.includes(p.id)} aria-label="Save story"><Bookmark size={15} /></button>
                  </div>
                  <div className="nz-card__body">
                    <Meta post={p} />
                    <h3 className="nz-card__title">{p.title}</h3>
                    <p className="nz-card__excerpt">{p.excerpt}</p>
                    {p.download && p.fileMeta && <p className="nz-card__file">{p.fileMeta}</p>}
                    <div className="nz-card__foot">
                      <PostLink post={p} onQuick={setQuick} className="nz-link">
                        {p.download ? <>{p.fileLabel || "Download"} <Download size={14} /></> : <>Read story <ArrowUpRight size={14} /></>}
                      </PostLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {filtered.length > visible && (
            <button type="button" className="nz-more" onClick={() => setVisible((v) => v + 4)}>
              Load more stories ({filtered.length - visible} left)
            </button>
          )}
        </div>

        <aside className="nz-side">
          <div className="nz-widget">
            <h3 className="nz-widget__title">Stay connected</h3>
            {stats.map((s) => (
              <div key={s.label} className="nz-follow">
                <span className="nz-follow__icon"><s.Icon size={16} /></span>
                <span><strong>{s.label}</strong><small>{s.sub}</small></span>
              </div>
            ))}
          </div>

          <div className="nz-widget">
            <h3 className="nz-widget__title">Most recent</h3>
            {newsItems.slice(0, 4).map((p) => (
              <PostLink key={p.id} post={p} onQuick={setQuick} className="nz-mini">
                <Img src={p.img} />
                <span><strong>{p.title}</strong><small>{p.date}</small></span>
              </PostLink>
            ))}
          </div>

          <div className="nz-widget nz-widget--news">
            <h3 className="nz-widget__title">Weekly newsletter</h3>
            {sub.done ? (
              <p className="nz-sub__ok"><CheckCircle2 size={16} /> You're subscribed. Watch your inbox.</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (sub.email) setSub({ email: "", done: true }); }}>
                <p>Biotech news and stewardship updates, once a week.</p>
                <input type="email" required value={sub.email} onChange={(e) => setSub({ ...sub, email: e.target.value })} placeholder="Your email" />
                <button type="submit">Subscribe</button>
              </form>
            )}
          </div>

          <div className="nz-widget">
            <h3 className="nz-widget__title"><Flame size={15} /> Hot topics</h3>
            <div className="nz-tags">
              {Object.keys(categories).map((t) => (
                <button key={t} type="button" className="nz-tagbtn" onClick={() => setActiveTab(t)}>{t}</button>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {/* ── CONTACT ── */}
      <section id="contact" className="nz-contact">
        <div className="nz-wrap nz-contact__grid">
          <div className="nz-contact__info">
            <h2 className="nz-contact__title">Get in touch with our team</h2>
            <p>Have questions regarding biotechnology research, media partnerships, or stewardship events? Our communication officers are ready to help.</p>
            <ul>
              {CONTACT_DETAILS.map(({ Icon, label }) => (
                <li key={label}><span><Icon size={18} /></span>{label}</li>
              ))}
            </ul>
          </div>
          <div className="nz-contact__card">
            {submitted ? (
              <div className="nz-success">
                <CheckCircle2 size={36} />
                <h3>Message received</h3>
                <p>Thank you for reaching out. Our communication officer will respond shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="nz-form">
                <label>Full name
                  <div className="nz-field"><User size={15} />
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Dr. Jean Paul" />
                  </div>
                </label>
                <label>Email address
                  <div className="nz-field"><Mail size={15} />
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@institution.rw" />
                  </div>
                </label>
                <label>Message / inquiry
                  <div className="nz-field nz-field--area"><MessageSquare size={15} />
                    <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we assist your research or media publication?" />
                  </div>
                </label>
                <button type="submit" disabled={isSubmitting} className="nz-submit">
                  <SendHorizonal size={15} /> {isSubmitting ? "Sending..." : "Submit inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── QUICK-READ MODAL ── */}
      {quick && (
        <div className="nz-modal" role="dialog" aria-modal="true" aria-label={quick.title} onClick={() => setQuick(null)}>
          <div className="nz-modal__box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="nz-modal__close" onClick={() => setQuick(null)} aria-label="Close"><X size={18} /></button>
            <Img src={quick.img} alt={quick.title} />
            <div className="nz-modal__body">
              <Chip post={quick} />
              <h2>{quick.title}</h2>
              <Meta post={quick} />
              <p>{quick.excerpt}</p>
              <p className="nz-modal__note">Full article coming soon. Replace this placeholder story with your own content.</p>
              <button type="button" className={`nz-saved ${saved.includes(quick.id) ? "on" : ""}`} onClick={() => toggleSave(quick.id)}>
                <Bookmark size={14} /> {saved.includes(quick.id) ? "Saved" : "Save story"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showTop && (
        <button type="button" className="nz-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}