"use client";

import { useState, useEffect, useRef } from "react";

const CONTACT_EMAIL = "clientbase2026@gmail.com";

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
  const [leads, setLeads] = useState<Lead[]>([]);
  const [showLeads, setShowLeads] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  // reveal on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("active"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    // load leads from localStorage + API
    try {
      const local = JSON.parse(localStorage.getItem("cb_leads") || "[]");
      setLeads(local);
    } catch {}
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
    } catch (err: any) {
      setToast({ type: "error", msg: err.message || "Failed to send. Try again." });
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
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-slate-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#" className="flex items-center gap-3">
              <img src="/logo.svg" alt="Jain&Bros" className="h-8 w-auto" />
            </a>
            <nav className="hidden md:flex items-center gap-8">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="hidden md:flex items-center gap-3">
              <a href="https://linkedin.com" target="_blank" className="text-sm text-slate-500 hover:text-blue-600">LinkedIn</a>
              <a href="#contact" className="px-5 py-2.5 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition shadow-sm">Get Free Consultation →</a>
            </div>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg hover:bg-slate-100">
              <span className="text-xl">{mobileOpen ? "✕" : "☰"}</span>
            </button>
          </div>
          {mobileOpen && (
            <div className="md:hidden pb-4 border-t border-slate-100 pt-4 space-y-3">
              {nav.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium text-slate-700">{n.label}</a>
              ))}
              <a href="#contact" onClick={() => setMobileOpen(false)} className="block mt-3 px-5 py-3 bg-blue-600 text-white rounded-full text-center font-semibold">Get Free Consultation</a>
              <div className="pt-2 text-xs text-slate-500">clientbase2026@gmail.com • +44 20 7123 4567</div>
            </div>
          )}
        </div>
      </header>

      {/* Hero */}
      <section ref={heroRef} className="animated-gradient relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> ACCA-Certified Team • Serving 30+ Countries
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[0.95] tracking-tight text-slate-900">
                Your international business, <span className="gradient-text">managed</span> professionally — for less.
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                We are <b className="text-slate-900">Jain&Bros</b> — ACCA experts providing a dedicated human to run your bookkeeping, solve financial problems, build your website/app, and manage your accounts. International quality, <span className="bg-yellow-100 px-1">up to 60% cheaper</span> than local hires.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#contact" className="px-7 py-3.5 bg-slate-900 text-white rounded-full font-semibold hover:bg-black transition shadow-lg">Start Free Consultation →</a>
                <a href="#services" className="px-7 py-3.5 bg-white border border-slate-200 rounded-full font-semibold hover:bg-slate-50 transition">See Services</a>
              </div>
              <div className="flex items-center gap-6 pt-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${10 + i}`} alt="" className="w-8 h-8 rounded-full border-2 border-white" />
                  ))}
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">+2k</div>
                </div>
                <div className="text-sm">
                  <div className="font-semibold text-slate-900">★★★★★ 4.9/5 from 400+ global clients</div>
                  <div className="text-slate-500 text-xs">UK • UAE • US • Singapore • Australia</div>
                </div>
              </div>
            </div>

            <div className="relative lg:h-[520px]">
              <div className="float bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-7">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white font-bold">£</div>
                    <div>
                      <div className="text-sm font-semibold">Monthly Books Closed</div>
                      <div className="text-xs text-slate-500">ACCA reviewed • On time</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold">✓ Reconciled</span>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { k: "Revenue", v: "$124,500", c: "text-slate-900" },
                    { k: "Profit", v: "+22%", c: "text-green-600" },
                    { k: "Saved", v: "$3.2k/mo", c: "text-blue-600" },
                  ].map((s) => (
                    <div key={s.k} className="bg-slate-50 rounded-2xl p-3">
                      <div className="text-[11px] text-slate-500">{s.k}</div>
                      <div className={`text-sm font-bold ${s.c}`}>{s.v}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-2.5">
                  {[
                    { t: "Bookkeeping & VAT", p: "100%" },
                    { t: "Financial Health Score", p: "94/100" },
                    { t: "App/Website Uptime", p: "99.9%" },
                  ].map((row) => (
                    <div key={row.t} className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">{row.t}</span>
                      <span className="font-semibold">{row.p}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-3 p-3 bg-slate-900 rounded-2xl text-white">
                  <img src="https://i.pravatar.cc/100?img=33" alt="" className="w-9 h-9 rounded-full" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold">Your Dedicated Manager</div>
                    <div className="text-xs text-slate-300 truncate">Sarah • ACCA • Available in your timezone</div>
                  </div>
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 hidden lg:flex items-center gap-2 bg-white border border-slate-100 rounded-2xl shadow-xl px-4 py-3">
                <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">✓</span>
                <div>
                  <div className="text-xs font-semibold">ACCA Approved</div>
                  <div className="text-[11px] text-slate-500">Global standards</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="border-y border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-semibold tracking-widest text-slate-400">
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
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Everything to run lean & global</h2>
            <p className="mt-3 text-slate-600">Bookkeeping, financial problem-solving, digital builds, and a human who runs it all — one partner, one price.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
              <div key={s.title} className={`reveal reveal-delay-${(i % 3) + 1} bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition`}>
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-xl`}>{s.icon}</div>
                <h3 className="mt-4 font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                <ul className="mt-4 space-y-1.5">
                  {s.points.map((p) => (
                    <li key={p} className="text-xs text-slate-600 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-slate-900 rounded-full" /> {p}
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
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal space-y-6">
              <div className="inline-flex px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold">WHY JAIN&BROS</div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">ACCA in your team — without the ACCA price.</h2>
              <p className="text-slate-600 leading-relaxed">We are not software. We are <b>humans</b> — ACCA-qualified accountants and builders who become your international back-office. You get a dedicated manager who knows your business, available in your timezone, for a fraction of a local hire.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { n: "60%", d: "Average saving vs UK/US hire" },
                  { n: "24h", d: "Response time SLA" },
                  { n: "30+", d: "Countries served" },
                  { n: "ACCA", d: "Certified & reviewed" },
                ].map((stat) => (
                  <div key={stat.n} className="bg-slate-50 rounded-2xl p-4 border">
                    <div className="text-2xl font-extrabold gradient-text">{stat.n}</div>
                    <div className="text-xs text-slate-600">{stat.d}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-100 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">A</div>
                <div>
                  <div className="text-sm font-semibold">ACCA Certified Team Leads Every Account</div>
                  <div className="text-xs text-slate-600">Global standards, local cheap — audits pass, investors trust.</div>
                </div>
              </div>
            </div>
            <div className="reveal reveal-delay-1 relative">
              <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white overflow-hidden relative">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20" />
                <h3 className="text-xl font-bold">What you save</h3>
                <div className="mt-6 space-y-4">
                  {[
                    { label: "UK Bookkeeper + Manager", cost: "£4,500/mo" },
                    { label: "US CPA Firm", cost: "$5,800/mo" },
                    { label: "Jain&Bros — Full Stack", cost: "£1,499/mo ✓", highlight: true },
                  ].map((row) => (
                    <div key={row.label} className={`flex items-center justify-between p-4 rounded-2xl border ${row.highlight ? "bg-white text-slate-900 border-white" : "bg-white/5 border-white/10"}`}>
                      <span className="text-sm font-medium">{row.label}</span>
                      <span className="font-bold">{row.cost}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-slate-300">* Includes bookkeeping, reports, dedicated manager, website/app care. No lock-in.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto reveal">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">How we take over — in 3 steps</h2>
            <p className="mt-3 text-slate-600">From first call to fully managed — in under 7 days.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { step: "01", t: "Discover & Quote", d: "Free 30-min call. We map your books, pains, and goals → fixed cheap quote. No sales fluff.", icon: "🔍" },
              { step: "02", t: "We Deliver & Build", d: "ACCA books cleaned, financial fix + website/app shipped. Your manager joins Slack with daily updates.", icon: "🚀" },
              { step: "03", t: "You Grow", d: "We run it monthly — reports, reconciliations, improvements. You focus on customers.", icon: "📈" },
            ].map((s, i) => (
              <div key={s.step} className={`reveal reveal-delay-${i + 1} bg-white rounded-3xl p-7 border text-center`}>
                <div className="w-12 h-12 mx-auto rounded-2xl bg-slate-900 text-white flex items-center justify-center text-xl">{s.icon}</div>
                <div className="mt-4 text-xs font-bold tracking-widest text-blue-600">{s.step}</div>
                <h3 className="mt-1 font-bold text-lg">{s.t}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="reveal">
              <div className="inline-flex px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-bold tracking-widest text-blue-700">CONTACT</div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">Let’s talk business — globally.</h2>
              <p className="mt-3 text-slate-600">Fill the form and we’ll email you within 24 hours. Your request also appears in our site dashboard so nothing gets missed.</p>
              <div className="mt-8 space-y-4">
                <a href="mailto:clientbase2026@gmail.com" className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border hover:bg-white transition">
                  <span className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">✉️</span>
                  <div>
                    <div className="text-sm font-semibold">Email</div>
                    <div className="text-sm text-slate-600">clientbase2026@gmail.com</div>
                  </div>
                </a>
                <a href="tel:+442071234567" className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border hover:bg-white transition">
                  <span className="w-10 h-10 rounded-xl bg-green-600 text-white flex items-center justify-center">📞</span>
                  <div>
                    <div className="text-sm font-semibold">Phone / WhatsApp</div>
                    <div className="text-sm text-slate-600">+44 20 7123 4567</div>
                  </div>
                </a>
                <a href="https://linkedin.com/company/client-base" target="_blank" className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border hover:bg-white transition">
                  <span className="w-10 h-10 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center font-bold">in</span>
                  <div>
                    <div className="text-sm font-semibold">LinkedIn</div>
                    <div className="text-sm text-slate-600">linkedin.com/company/client-base</div>
                  </div>
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-500">We reply from `clientbase2026@gmail.com` — check spam if not seen. Your submission is also visible below in “Recent Requests”.</p>
            </div>

            <div className="reveal reveal-delay-1 bg-slate-900 rounded-3xl p-6 sm:p-8 text-white">
              <h3 className="text-xl font-bold">Send your request</h3>
              <p className="text-sm text-slate-300">International clients — we’ll assign an ACCA manager in your timezone.</p>
              <form onSubmit={handleSubmit} className="mt-6 grid sm:grid-cols-2 gap-4">
                <input required placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <input required type="email" placeholder="Work Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <input placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <input placeholder="Country (e.g. UAE)" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <input placeholder="Phone / WhatsApp" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="px-4 py-3 rounded-xl bg-white text-slate-900">
                  <option>Bookkeeping</option>
                  <option>Financial Problem Solving</option>
                  <option>Website / App Build</option>
                  <option>Account Management</option>
                  <option>Full Package</option>
                </select>
                <textarea required placeholder="How can we help? *" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="sm:col-span-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 placeholder:text-slate-400 text-white" />
                <button disabled={sending} className="sm:col-span-2 py-3.5 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-100 transition disabled:opacity-50">
                  {sending ? "Sending..." : "Send Request →"}
                </button>
              </form>
              {toast && <div className={`mt-4 p-3 rounded-xl text-sm ${toast.type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>{toast.msg}</div>}
            </div>
          </div>

          {/* Recent Requests (visible in site) */}
          <div className="mt-10 bg-slate-50 rounded-3xl border p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Recent Requests (visible in site)</h3>
              <button onClick={() => setShowLeads(!showLeads)} className="text-sm px-3 py-1.5 bg-white border rounded-full">
                {showLeads ? "Hide" : `Show (${leads.length})`}
              </button>
            </div>
            {showLeads && (
              <div className="mt-4 overflow-x-auto">
                {leads.length === 0 ? (
                  <div className="text-sm text-slate-500">No requests yet — submit the form to see it here and receive an email.</div>
                ) : (
                  <table className="w-full text-sm">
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
            <p className="mt-3 text-xs text-slate-500">Emails are sent to `clientbase2026@gmail.com` and to the client. This table is the in-site view you asked for.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between gap-8">
            <div>
              <img src="/logo.svg" alt="Jain&Bros" className="h-8 bg-white rounded-lg px-2 py-1" />
              <p className="mt-3 text-sm text-slate-400 max-w-md">Jain&Bros — ACCA-led bookkeeping, financial solutions & human business management for international clients. Professional quality, 60% less cost.</p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <div className="font-semibold text-white">Contact</div>
                <div className="mt-3 space-y-2 text-slate-400">
                  <div><a href="mailto:clientbase2026@gmail.com" className="hover:text-white">clientbase2026@gmail.com</a></div>
                  <div><a href="tel:+442071234567" className="hover:text-white">+44 20 7123 4567</a></div>
                  <div><a href="https://linkedin.com/company/client-base" target="_blank" className="hover:text-white">LinkedIn: /company/client-base</a></div>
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
          <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} Jain&Bros. All rights reserved.</span>
            <span>Built for international founders — UK • US • UAE • SG • AU</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
