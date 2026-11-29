"use client";

import { useState, useEffect, useRef } from "react";

const CONTACT_EMAIL = "jainandbros@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/company/jain-and-bros/";
const X_URL = "https://x.com/JainBross";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597182143141";
const INSTAGRAM_URL = "https://www.instagram.com/invites/contact/?utm_content=za5ldk6&knvt=pfdrprnnsvah";

type Lead = {
  id: string;
  name: string;
  email: string;
  company?: string;
  country?: string;
  phone?: string;
  service: string;
  message: string;
  createdAt: string;
};

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", country: "", phone: "", service: "Bookkeeping", message: "" });
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [leads, setLeads] = useState<Lead[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem("cb_leads") || "[]");
    } catch {
      return [];
    }
  });
  const [showLeads, setShowLeads] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  // reveal on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("active"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    // load leads from API
    fetch("/api/contact").then((r) => r.json()).then((d) => { if (Array.isArray(d)) setLeads(d); }).catch(() => {});
    return () => obs.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setToast({ type: "error", msg: "Please fill name, email and message." });
      setTimeout(() => setToast(null), 3000);
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      const newLead: Lead = data.lead || { id: Date.now().toString(), ...form, createdAt: new Date().toISOString() };
      const updated = [newLead, ...leads].slice(0, 100);
      setLeads(updated);
      localStorage.setItem("cb_leads", JSON.stringify(updated));
      // trigger mailto as fallback for email notification
      const subject = encodeURIComponent(`New Jain&Bros inquiry from ${form.name} — ${form.service}`);
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nCountry: ${form.country}\nPhone: ${form.phone}\nService: ${form.service}\n\nMessage:\n${form.message}\n\n— Sent via jainandbros.example.com`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      setToast({ type: "success", msg: "✅ Request sent! We’ll email you within 24h. Also saved in site." });
      setForm({ name: "", email: "", company: "", country: "", phone: "", service: "Bookkeeping", message: "" });
      setShowLeads(true);
    } catch (err) {
      setToast({ type: "error", msg: err instanceof Error ? err.message : "Failed to send. Try again." });
    } finally {
      setSending(false);
      setTimeout(() => setToast(null), 4000);
    }
  };

  const nav = [
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why" },
    { label: "How it Works", href: "#process" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <div className="site-watermark" aria-hidden="true" />
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-slate-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 sm:h-24 md:h-28 items-center justify-between">
            <a href="#" className="flex items-center gap-3 rounded-xl bg-white px-2 py-1 shadow-sm">
              <img src="/logo.jpeg" alt="Jain&Bros" className="h-16 sm:h-20 md:h-24 w-auto max-w-[55vw] object-contain" />
            </a>
            <nav className="hidden md:flex items-center gap-8">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="hidden md:flex items-center gap-3">
              <a href={LINKEDIN_URL} target="_blank" className="text-sm text-slate-500 hover:text-blue-600">LinkedIn</a>
              <a href={X_URL} target="_blank" className="text-sm text-slate-500 hover:text-slate-900">X</a>
              <a href={FACEBOOK_URL} target="_blank" className="text-sm text-slate-500 hover:text-blue-600">Facebook</a>
              <a href={INSTAGRAM_URL} target="_blank" className="text-sm text-slate-500 hover:text-pink-600">Instagram</a>
              <a href="#contact" className="px-5 py-2.5 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition shadow-sm">Get Free Consultation →</a>
            </div>
            <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" aria-expanded={mobileOpen} aria-controls="mobile-menu" className="md:hidden p-3 -mr-1 rounded-lg hover:bg-slate-100">
              <span className="text-xl">{mobileOpen ? "✕" : "☰"}</span>
            </button>
          </div>
          {mobileOpen && (
            <div id="mobile-menu" className="md:hidden pb-4 border-t border-slate-100 pt-4 space-y-3">
              <div className="grid grid-cols-1 gap-2">
                {nav.map((n) => (
                  <a key={n.href} href={n.href} onClick={() => setMobileOpen(false)} className="rounded-xl bg-slate-50 px-3 py-2.5 text-center text-sm font-medium text-slate-700">{n.label}</a>
                ))}
              </div>
              <a href="#contact" onClick={() => setMobileOpen(false)} className="block w-full px-5 py-3 bg-blue-600 text-white rounded-full text-center font-semibold">Get Free Consultation</a>
              <div className="pt-1 text-center text-xs text-slate-500">jainandbros@gmail.com • +91-9928793089</div>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-500">
                <a href={LINKEDIN_URL} target="_blank" className="hover:text-blue-600">LinkedIn</a>
                <a href={X_URL} target="_blank" className="hover:text-slate-900">X</a>
                <a href={FACEBOOK_URL} target="_blank" className="hover:text-blue-600">Facebook</a>
                <a href={INSTAGRAM_URL} target="_blank" className="hover:text-pink-600">Instagram</a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero */}
      <section ref={heroRef} className="animated-gradient relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[11px] sm:text-xs font-semibold text-blue-700">
                <span className="w-2 h-2 shrink-0 bg-green-500 rounded-full animate-pulse" /> ACCA-Certified Team • Serving 30+ Countries
              </div>
              <h1 className="text-[clamp(2rem,8vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight text-slate-900 text-balance break-words">
                Your international business, <span className="gradient-text">managed</span> professionally — for less.
              </h1>
              <p className="text-[clamp(0.95rem,3.6vw,1.125rem)] text-slate-600 leading-relaxed max-w-xl break-words">
                We are <b className="text-slate-900">Jain&Bros</b> — ACCA experts providing a dedicated human to run your bookkeeping, solve financial problems, build your website/app, and manage your accounts. International quality, <span className="bg-yellow-100 px-1">up to 60% cheaper</span> than local hires.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#contact" className="w-full sm:w-auto px-7 py-3.5 bg-slate-900 text-white rounded-full font-semibold text-center hover:bg-black transition shadow-lg">Start Free Consultation →</a>
                <a href="#services" className="w-full sm:w-auto px-7 py-3.5 bg-white border border-slate-200 rounded-full font-semibold text-center hover:bg-slate-50 transition">See Services</a>
              </div>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <div className="flex shrink-0 -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${10 + i}`} alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                  ))}
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">+2k</div>
                </div>
                <div className="min-w-0 text-sm break-words">
                  <div className="font-semibold text-slate-900">★★★★★ 50+ clients globally &amp; across India</div>
                  <div className="text-slate-500 text-xs">ACCA accounting • Software &amp; AI automation</div>
                </div>
              </div>
            </div>

            <div className="relative min-w-0 lg:h-[520px]">
              <div className="float bg-white rounded-3xl shadow-2xl border border-slate-100 p-4 sm:p-7 min-w-0">
                <div className="mb-6 min-w-0">
                  <span className="inline-flex px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold tracking-widest">THE FOUNDERS</span>
                  <div className="mt-2 text-[clamp(1rem,4.5vw,1.125rem)] font-extrabold tracking-tight text-slate-900 break-words">ACCA expertise meets AI engineering</div>
                  <div className="text-xs text-slate-500 break-words">Accountants and builders, leading the firm together.</div>
                </div>
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 p-3 rounded-2xl sm:gap-4 sm:p-4 bg-slate-900 text-white">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-sm font-extrabold">NJ</div>
                    <div className="flex-1 min-w-0 break-words leading-snug">
                      <div className="font-bold">Nikhil Jain</div>
                      <div className="text-xs text-slate-300">ACCA Co-founder • Accounting standards, review &amp; advisory</div>
                    </div>
                    <span className="hidden sm:inline-block shrink-0 px-2 py-1 rounded-full bg-white/10 text-[10px] font-semibold">ACCA</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 p-3 rounded-2xl sm:gap-4 sm:p-4 bg-blue-50 border border-blue-100">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 text-white flex items-center justify-center text-sm font-extrabold">AJ</div>
                    <div className="flex-1 min-w-0 break-words leading-snug">
                      <div className="font-bold text-slate-900">Aman Jain</div>
                      <div className="text-xs text-slate-600">Co-founder &amp; Developer • BTech CSE, Manipal University Jaipur</div>
                    </div>
                    <span className="hidden sm:inline-block shrink-0 px-2 py-1 rounded-full bg-white text-blue-700 text-[10px] font-semibold">AI &amp; Software</span>
                  </div>
                </div>
                <div className="mt-5 px-4 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs sm:text-sm font-semibold break-words">
                  Automated books. ACCA signed off. Founder-led.
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 hidden lg:flex items-center gap-2 bg-white border border-slate-100 rounded-2xl shadow-xl px-4 py-3">
                <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">✓</span>
                <div>
                  <div className="text-xs font-semibold">Founder-led</div>
                  <div className="text-[11px] text-slate-500">ACCA + engineering</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="border-y border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-10 text-[11px] sm:text-xs font-semibold tracking-widest text-slate-400 break-words">
          <span>TRUSTED BY FOUNDERS IN</span>
          <span className="flex items-center gap-2">🇬🇧 UK</span>
          <span className="flex items-center gap-2">🇦🇪 UAE</span>
          <span className="flex items-center gap-2">🇺🇸 USA</span>
          <span className="flex items-center gap-2">🇸🇬 SINGAPORE</span>
          <span className="flex items-center gap-2">🇦🇺 AUSTRALIA</span>
        </div>
      </div>

      {/* Services */}
      <section id="services" className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center reveal">
            <div className="inline-flex px-3 py-1 rounded-full bg-white border text-xs font-semibold tracking-widest text-slate-500">SERVICES</div>
            <h2 className="mt-3 text-[clamp(1.75rem,5vw,2.25rem)] font-extrabold tracking-tight text-slate-900 text-balance break-words">Everything to run lean & global</h2>
            <p className="mt-3 text-slate-600 break-words">Bookkeeping, financial problem-solving, digital builds, and a human who runs it all — one partner, one price.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                icon: "📒",
                title: "International Bookkeeping",
                desc: "ACCA-compliant books, VAT, payroll, month-end close. Xero/QB/Excel — clean, audit-ready, on time.",
                points: ["Daily reconciliation", "VAT & tax ready", "Management reports"],
                color: "from-blue-600 to-cyan-500",
              },
              {
                icon: "💡",
                title: "Financial Problem Solving",
                desc: "Cash-flow crises, profit leaks, funding gaps — we diagnose and fix with models, forecasts and action plans.",
                points: ["Cash-flow rescue", "Profit improvement", "Funding decks"],
                color: "from-violet-600 to-indigo-500",
              },
              {
                icon: "💻",
                title: "Website & Application Build",
                desc: "High-converting sites & apps to attract global users — responsive, animated, fast, SEO-ready. You own it.",
                points: ["Next.js / React", "E-commerce & SaaS", "Maintenance included"],
                color: "from-emerald-600 to-teal-500",
              },
              {
                icon: "🤝",
                title: "Dedicated Business Management",
                desc: "A real human manager for your business — accounts, vendors, ops — professionally and far cheaper than hiring.",
                points: ["Your timezone", "Slack/Email/Call", "60% cost saving"],
                color: "from-orange-600 to-red-500",
              },
            ].map((s, i) => (
              <div key={s.title} className={`reveal reveal-delay-${(i % 3) + 1} bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-sm hover:shadow-xl transition min-w-0 break-words`}>
                <div className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-xl`}>{s.icon}</div>
                <h3 className="mt-4 font-bold text-slate-900 break-words">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed break-words">{s.desc}</p>
                <ul className="mt-4 space-y-1.5">
                  {s.points.map((p) => (
                    <li key={p} className="text-xs text-slate-600 flex items-start gap-2 break-words">
                      <span className="w-1.5 h-1.5 mt-1.5 shrink-0 bg-slate-900 rounded-full" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why ACCA + cheap */}
      <section id="why" className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="reveal space-y-6 min-w-0">
              <div className="inline-flex px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold">WHY JAIN&BROS</div>
              <h2 className="text-[clamp(1.75rem,5vw,2.25rem)] font-extrabold tracking-tight text-balance break-words">ACCA in your team — without the ACCA price.</h2>
              <p className="text-slate-600 leading-relaxed break-words">We are not software. We are <b>humans</b> — ACCA-qualified accountants and builders who become your international back-office. You get a dedicated manager who knows your business, available in your timezone, for a fraction of a local hire.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  { n: "60%", d: "Average saving vs UK/US hire" },
                  { n: "24h", d: "Response time SLA" },
                  { n: "30+", d: "Countries served" },
                  { n: "ACCA", d: "Certified & reviewed" },
                ].map((stat) => (
                  <div key={stat.n} className="bg-slate-50 rounded-2xl p-3 sm:p-4 border text-center sm:text-left min-w-0 break-words">
                    <div className="text-2xl font-extrabold gradient-text">{stat.n}</div>
                    <div className="text-xs text-slate-600 break-words">{stat.d}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-100 rounded-2xl">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">A</div>
                <div className="min-w-0 break-words">
                  <div className="text-sm font-semibold">ACCA Certified Team Leads Every Account</div>
                  <div className="text-xs text-slate-600">Global standards, local cheap — audits pass, investors trust.</div>
                </div>
              </div>
            </div>
            <div className="reveal reveal-delay-1 relative min-w-0">
              <div className="bg-slate-900 rounded-3xl p-5 sm:p-8 text-white overflow-hidden relative min-w-0">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20" />
                <h3 className="text-[clamp(1.1rem,4vw,1.25rem)] font-bold break-words">What you save with Jain&Bros</h3>
                <div className="mt-6 space-y-4">
                  {[
                    { label: "UK Bookkeeper + Manager", cost: "£4,500/mo" },
                    { label: "Jain&Bros — Full Stack", cost: "£999/mo ✓", highlight: true },
                  ].map((row) => (
                    <div key={row.label} className={`flex flex-col items-start justify-between gap-1 p-3 rounded-2xl border sm:flex-row sm:items-center sm:gap-3 sm:p-4 ${row.highlight ? "bg-white text-slate-900 border-white" : "bg-white/5 border-white/10"}`}>
                      <span className="text-xs font-medium sm:text-sm break-words">{row.label}</span>
                      <span className="text-xs font-bold sm:text-sm sm:whitespace-nowrap break-words">{row.cost}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-slate-300 break-words">* Includes bookkeeping, reports, dedicated manager, website/app care. No lock-in.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto reveal">
            <h2 className="text-[clamp(1.75rem,5vw,2.25rem)] font-extrabold tracking-tight text-balance break-words">How we take over — in 3 steps</h2>
            <p className="mt-3 text-slate-600 break-words">From first call to fully managed — in under 7 days.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { step: "01", t: "Discover & Quote", d: "Free 30-min call. We map your books, pains, and goals → fixed cheap quote. No sales fluff.", icon: "🔍" },
              { step: "02", t: "We Deliver & Build", d: "ACCA books cleaned, financial fix + website/app shipped. Your manager joins Slack with daily updates.", icon: "🚀" },
              { step: "03", t: "You Grow", d: "We run it monthly — reports, reconciliations, improvements. You focus on customers.", icon: "📈" },
            ].map((s, i) => (
              <div key={s.step} className={`reveal reveal-delay-${i + 1} bg-white rounded-3xl p-5 sm:p-7 border text-center min-w-0 break-words`}>
                <div className="w-12 h-12 mx-auto rounded-2xl bg-slate-900 text-white flex items-center justify-center text-xl">{s.icon}</div>
                <div className="mt-4 text-xs font-bold tracking-widest text-blue-600">{s.step}</div>
                <h3 className="mt-1 font-bold text-lg break-words">{s.t}</h3>
                <p className="mt-2 text-sm text-slate-600 break-words">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            <div className="reveal min-w-0">
              <div className="inline-flex px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-bold tracking-widest text-blue-700">CONTACT</div>
              <h2 className="mt-3 text-[clamp(1.75rem,5vw,2.25rem)] font-extrabold tracking-tight text-balance break-words">Let’s talk business — globally.</h2>
              <p className="mt-3 text-slate-600 break-words">Fill the form and we’ll email you within 24 hours. Your request also appears in our site dashboard so nothing gets missed.</p>
              <div className="mt-8 space-y-3 sm:space-y-4">
                <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border sm:gap-4 sm:p-4 hover:bg-white transition min-w-0 break-words">
                  <span className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">✉️</span>
                  <div>
                    <div className="text-sm font-semibold">Email</div>
                    <div className="text-sm text-slate-600">jainandbros@gmail.com</div>
                  </div>
                </a>
                <a href="tel:+919928793089" className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border sm:gap-4 sm:p-4 hover:bg-white transition min-w-0 break-words">
                  <span className="w-10 h-10 rounded-xl bg-green-600 text-white flex items-center justify-center">📞</span>
                  <div>
                    <div className="text-sm font-semibold">Phone / WhatsApp</div>
                    <div className="text-sm text-slate-600">+91-9928793089</div>
                  </div>
                </a>
                <a href={LINKEDIN_URL} target="_blank" className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border sm:gap-4 sm:p-4 hover:bg-white transition min-w-0 break-words">
                  <span className="w-10 h-10 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center font-bold">in</span>
                  <div>
                    <div className="text-sm font-semibold">LinkedIn</div>
                    <div className="text-sm text-slate-600">linkedin.com/company/jain-and-bros</div>
                  </div>
                </a>
                <a href={X_URL} target="_blank" className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border sm:gap-4 sm:p-4 hover:bg-white transition min-w-0 break-words">
                  <span className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold">X</span>
                  <div>
                    <div className="text-sm font-semibold">X</div>
                    <div className="text-sm text-slate-600">x.com/JainBross</div>
                  </div>
                </a>
                <a href={FACEBOOK_URL} target="_blank" className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border sm:gap-4 sm:p-4 hover:bg-white transition min-w-0 break-words">
                  <span className="w-10 h-10 rounded-xl bg-[#1877F2] text-white flex items-center justify-center font-bold">f</span>
                  <div>
                    <div className="text-sm font-semibold">Facebook</div>
                    <div className="text-sm text-slate-600">Jain&Bros</div>
                  </div>
                </a>
                <a href={INSTAGRAM_URL} target="_blank" className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border sm:gap-4 sm:p-4 hover:bg-white transition min-w-0 break-words">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center font-bold">◎</span>
                  <div>
                    <div className="text-sm font-semibold">Instagram</div>
                    <div className="text-sm text-slate-600">@jainandbros</div>
                  </div>
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-500">We reply from jainandbros@gmail.com — check spam if not seen. Your submission is also visible below in “Recent Requests”.</p>
            </div>

            <div className="reveal reveal-delay-1 bg-slate-900 rounded-3xl p-5 sm:p-8 text-white min-w-0">
              <h3 className="text-[clamp(1.1rem,4vw,1.25rem)] font-bold break-words">Send your request</h3>
              <p className="text-sm text-slate-300 break-words">International clients — we’ll assign an ACCA manager in your timezone.</p>
              <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full min-w-0 px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <input required type="email" placeholder="Work Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full min-w-0 px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <input placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full min-w-0 px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <input placeholder="Country (e.g. UAE)" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full min-w-0 px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <input placeholder="Phone / WhatsApp" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full min-w-0 px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full min-w-0 px-4 py-3 rounded-xl bg-white text-slate-900">
                  <option>Bookkeeping</option>
                  <option>Financial Problem Solving</option>
                  <option>Website / App Build</option>
                  <option>Account Management</option>
                  <option>Full Package</option>
                </select>
                <textarea required placeholder="How can we help? *" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full min-w-0 sm:col-span-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <button disabled={sending} className="w-full sm:col-span-2 py-3.5 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-100 transition disabled:opacity-50">
                  {sending ? "Sending..." : "Send Request →"}
                </button>
              </form>
              {toast && <div className={`mt-4 p-3 rounded-xl text-sm break-words ${toast.type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>{toast.msg}</div>}
            </div>
          </div>

          {/* Recent Requests (visible in site) */}
          <div className="mt-10 bg-slate-50 rounded-3xl border p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold break-words">Recent Requests (visible in site)</h3>
              <button onClick={() => setShowLeads(!showLeads)} className="text-sm px-3 py-1.5 bg-white border rounded-full shrink-0">
                {showLeads ? "Hide" : `Show (${leads.length})`}
              </button>
            </div>
            {showLeads && (
              <div className="mt-4 w-full max-w-full overflow-x-auto">
                {leads.length === 0 ? (
                  <div className="text-sm text-slate-500 break-words">No requests yet — submit the form to see it here and receive an email.</div>
                ) : (
                  <table className="w-full min-w-[640px] text-sm">
                    <thead>
                      <tr className="text-left text-slate-500 border-b">
                        <th className="py-2">Date</th>
                        <th className="py-2">Name</th>
                        <th className="py-2">Company</th>
                        <th className="py-2">Service</th>
                        <th className="py-2">Contact</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.map((l) => (
                        <tr key={l.id} className="border-b last:border-0">
                          <td className="py-2 text-xs">{new Date(l.createdAt).toLocaleDateString()}</td>
                          <td className="py-2 font-medium">{l.name}</td>
                          <td className="py-2">{l.company || "-"}</td>
                          <td className="py-2"><span className="px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs">{l.service}</span></td>
                          <td className="py-2 text-xs">{l.email} {l.phone ? `• ${l.phone}` : ""}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
            <p className="mt-3 text-xs text-slate-500 break-words">Emails are sent to jainandbros@gmail.com and to the client. This table is the in-site view you asked for.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between gap-8">
            <div className="min-w-0">
              <div className="inline-flex rounded-xl bg-white px-2 py-1">
                <img src="/3.jpeg" alt="Jain&Bros" className="h-auto w-40 sm:w-56 max-w-[55vw] object-contain" />
              </div>
              <p className="mt-3 text-sm text-slate-400 max-w-md break-words">Jain&Bros — ACCA-led bookkeeping, financial solutions & human business management for international clients. Professional quality, 60% less cost.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm min-w-0">
              <div>
                <div className="font-semibold text-white">Contact</div>
                <div className="mt-3 space-y-2 text-slate-400 break-words">
                  <div><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">jainandbros@gmail.com</a></div>
                  <div><a href="tel:+919928793089" className="hover:text-white">+91-9928793089</a></div>
                  <div><a href={LINKEDIN_URL} target="_blank" className="hover:text-white">LinkedIn: /company/jain-and-bros</a></div>
                  <div><a href={X_URL} target="_blank" className="hover:text-white">X: @JainBross</a></div>
                  <div><a href={FACEBOOK_URL} target="_blank" className="hover:text-white">Facebook: Jain&Bros</a></div>
                  <div><a href={INSTAGRAM_URL} target="_blank" className="hover:text-white">Instagram: @jainandbros</a></div>
                </div>
              </div>
              <div>
                <div className="font-semibold text-white">Links</div>
                <div className="mt-3 space-y-2">
                  <a href="#services" className="block hover:text-white">Services</a>
                  <a href="#why" className="block hover:text-white">Why ACCA</a>
                  <a href="#contact" className="block hover:text-white">Contact Form</a>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap flex-col sm:flex-row justify-between gap-2 text-center sm:text-left text-xs text-slate-500 break-words">
            <span>© {new Date().getFullYear()} Jain&Bros. All rights reserved.</span>
            <span>Built for international founders — UK • US • UAE • SG • AU</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
