"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Check,
  Compass,
  Copy,
  Globe2,
  Linkedin,
  Scale,
} from "lucide-react";

const CORRIDORS = [
  {
    id: "london",
    city: "London",
    region: "United Kingdom",
    role: "Law, Banking & Modest Couture Origins",
    detail:
      "Trained as a barrister in the United Kingdom before stepping into investment banking and private capital at Morgan Stanley and QIB (UK). Later launched Haute Élan and London Modest Fashion Week from London, placing modest luxury designers on an international retail stage.",
    institutions: ["UK Bar Training", "Morgan Stanley", "QIB (UK)", "London Modest Fashion Week"],
  },
  {
    id: "mena",
    city: "Dubai & Riyadh",
    region: "GCC & MENA",
    role: "Venture Capital & Sovereign Innovation",
    detail:
      "Led venture initiatives and regional advisory across the Middle East—including corporate finance experience with Abu Dhabi Commercial Bank and Qatar Venture Capital, venture leadership with PwC Middle East, and startup ecosystem work spanning Saudi Arabia and MITEF Pan Arab.",
    institutions: ["PwC Middle East Ventures", "ADCB & Qatar Venture Capital", "MITEF Pan Arab / KSA", "Flyfwd Ventures"],
  },
  {
    id: "sea",
    city: "Kuala Lumpur & Jakarta",
    region: "Southeast Asia",
    role: "2018 Strategic Fashion-Tech Exit",
    detail:
      "Scaled Haute Élan into one of the world's recognized luxury modest fashion platforms, culminating in a 2018 strategic acquisition by a coalition involving members of the Malaysian Royal Family and leading Indonesian modest fashion e-commerce platform HIJUP.",
    institutions: ["Haute Élan Acquisition (2018)", "HIJUP Indonesia", "Malaysian Royal Coalition", "Singapore Scale Corridor"],
  },
  {
    id: "pakistan",
    city: "Karachi & Islamabad",
    region: "Pakistan",
    role: "Shark Tank Pakistan & Cross-Border Capital",
    detail:
      "Joined the founding investor panel on Season 1 of Shark Tank Pakistan (Green Entertainment), bringing institutional governance, international branding standards, and cross-border scaling discipline to early-stage Pakistani consumer, fashion, and technology founders.",
    institutions: ["Shark Tank Pakistan (Season 1)", "Consumer & D2C Backing", "Cross-Border Scaling", "Founder Advisory"],
  },
];

const TRACK_RECORD = [
  {
    period: "Foundation",
    title: "UK Barrister & Investment Banking",
    summary:
      "Combined legal training at the UK Bar with institutional finance at Morgan Stanley, Abu Dhabi Commercial Bank, QIB (UK), and Qatar Venture Capital—advising and managing real estate and hospitality allocations for ultra-high-net-worth families.",
  },
  {
    period: "Operating Exit · 2018",
    title: "Haute Élan & London Modest Fashion Week",
    summary:
      "Built Haute Élan from concept into a global modest luxury marketplace and inaugurated London Modest Fashion Week. Completed a landmark strategic exit in 2018 to HIJUP and members of the Malaysian Royal Family.",
  },
  {
    period: "Venture Capital",
    title: "Flyfwd Ventures & Regional Advisory",
    summary:
      "Serves as General Partner at Flyfwd Ventures, advising and investing in seed-to-scale technology and consumer companies across London, Dubai, and Singapore while partnering with regional sovereign and corporate innovation mandates.",
  },
  {
    period: "2024 – Present",
    title: "Shark Tank Pakistan — Founding Shark",
    summary:
      "Brought global retail, venture, and legal discipline to national television on Season 1 of Shark Tank Pakistan, evaluating emerging consumer brands and tech-enabled businesses built out of Pakistan.",
  },
];

export function RomannaProfileClient() {
  const [activeCorridor, setActiveCorridor] = useState(CORRIDORS[0].id);
  const [pitchTopic, setPitchTopic] = useState("Consumer / Fashion Venture");
  const [founderName, setFounderName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const corridor = CORRIDORS.find((c) => c.id === activeCorridor) ?? CORRIDORS[0];

  const draftText = `Dear Romanna,\n\nI am writing regarding ${pitchTopic} (${companyName || "our venture"}).\n\n${
    note || "Brief overview of what we are building, current traction, and how your cross-border retail & venture perspective aligns."
  }\n\nWarm regards,\n${founderName || "[Your Name]"}`;

  const handleCopyNote = async () => {
    try {
      await navigator.clipboard.writeText(draftText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfbf8] text-[#1d1517]">
      {/* Minimal Mayfair Header */}
      <header className="sticky top-0 z-40 border-b border-[#e8e1d8] bg-[#fdfbf8]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="font-serif text-2xl font-medium tracking-[0.06em] text-[#1d1517]">
              ROMANNA DADA
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5e5255] md:flex">
            <a href="#record" className="transition-colors hover:text-[#1d1517]">
              Track Record
            </a>
            <a href="#exit" className="transition-colors hover:text-[#1d1517]">
              Haute Élan
            </a>
            <a href="#corridors" className="transition-colors hover:text-[#1d1517]">
              Global Corridors
            </a>
            <a
              href="#connect"
              className="border border-[#1d1517] px-4 py-2 text-[#1d1517] transition-colors hover:bg-[#1d1517] hover:text-[#fdfbf8]"
            >
              Connect
            </a>
          </nav>
        </div>
      </header>

      {/* Split Editorial Cover */}
      <section id="top" className="border-b border-[#e8e1d8]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9b7d54]">
              London · Dubai · Riyadh · Karachi
            </p>
            <h1 className="mt-5 font-serif text-5xl font-normal leading-[1.03] tracking-tight text-[#1d1517] sm:text-6xl lg:text-[68px]">
              Romanna Dada
            </h1>
            <p className="mt-3 font-serif text-xl italic text-[#7a6354] sm:text-2xl">
              Barrister · Investment Banker · Exited Founder · General Partner
            </p>

            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#4f4346]">
              UK-trained barrister and former{" "}
              <strong className="font-medium text-[#1d1517]">Morgan Stanley</strong> banker who
              founded and exited{" "}
              <strong className="font-medium text-[#1d1517]">Haute Élan</strong> (acquired 2018 by
              HIJUP &amp; Malaysian royal investors). Today she backs global consumer and tech
              founders as General Partner at{" "}
              <strong className="font-medium text-[#1d1517]">Flyfwd Ventures</strong> and founding
              investor on <strong className="font-medium text-[#1d1517]">Shark Tank Pakistan</strong>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://www.linkedin.com/in/romannadada"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#1d1517] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#fdfbf8] transition-opacity hover:opacity-90"
              >
                <Linkedin className="h-3.5 w-3.5" />
                Connect on LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#exit"
                className="inline-flex items-center gap-2 border border-[#1d1517]/25 bg-white px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1d1517] hover:border-[#1d1517]"
              >
                2018 Exit Case Study
              </a>
            </div>

            {/* Quiet Press & Institutional Strip */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#e8e1d8] pt-6">
              <div>
                <p className="font-serif text-3xl text-[#1d1517]">2018</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a6b6e]">
                  Haute Élan Exit
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#1d1517]">1,000+</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a6b6e]">
                  Press Features · Forbes
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#1d1517]">4 Hubs</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a6b6e]">
                  UK · GCC · SEA · PK
                </p>
              </div>
            </div>
          </div>

          {/* Right Mayfair Editorial Photograph */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-md lg:ml-auto lg:mr-0">
              <div className="border border-[#e4dbd0] bg-white p-3.5 shadow-[0_12px_40px_rgba(29,21,23,0.05)]">
                <div className="overflow-hidden bg-[#f2ece4]">
                  <img
                    src="/images/mayfair-archway.jpg"
                    alt="Classical Mayfair limestone archway with draped ivory silk and bronze vessel"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7a6b6e]">
                  <span>Mayfair · Dubai · Karachi</span>
                  <span className="text-[#9b7d54]">Private Capital &amp; Retail</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Haute Élan Case Study (Editorial Deep Feature) */}
      <section id="exit" className="bg-[#1d1517] py-20 text-[#fdfbf8]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c5a87c]">
                Operating Milestone · 2018 Acquisition
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-white sm:text-5xl">
                Building &amp; Exiting Haute Élan
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#cfc6c8]">
                Before modest luxury became an accepted global retail category, Romanna Dada built
                Haute Élan into an international digital marketplace connecting independent modest
                couture houses with buyers across Europe, the Gulf, and Southeast Asia—anchored by
                London Modest Fashion Week.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              {[
                {
                  step: "01",
                  title: "Category Creation",
                  desc: "Established a global e-commerce home for luxury modest fashion alongside London Modest Fashion Week.",
                },
                {
                  step: "02",
                  title: "International Press",
                  desc: "Multiple features in Forbes and over 1,000 international media publications covering the global modest economy.",
                },
                {
                  step: "03",
                  title: "2018 Strategic Exit",
                  desc: "Acquired by a strategic coalition uniting Indonesian platform HIJUP and members of the Malaysian Royal Family.",
                },
              ].map((card) => (
                <div
                  key={card.step}
                  className="border border-white/12 bg-white/[0.03] p-6"
                >
                  <p className="font-mono text-[11px] text-[#c5a87c]">{card.step}</p>
                  <h3 className="mt-3 font-serif text-2xl text-white">{card.title}</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#c6bcbf]">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Global Corridors */}
      <section id="corridors" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e8e1d8] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9b7d54]">
              Cross-Border Footprint
            </p>
            <h2 className="mt-2 font-serif text-4xl text-[#1d1517] sm:text-5xl">
              Four Markets, One Operating Lens
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7a6b6e]">
            <Globe2 className="h-3.5 w-3.5 text-[#9b7d54]" />
            <span>Select a Regional Hub</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {CORRIDORS.map((c) => {
            const active = c.id === activeCorridor;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCorridor(c.id)}
                className={`border px-5 py-3 text-left transition-colors ${
                  active
                    ? "border-[#1d1517] bg-[#1d1517] text-[#fdfbf8]"
                    : "border-[#e4dbd0] bg-white text-[#1d1517] hover:border-[#1d1517]"
                }`}
              >
                <p className="font-serif text-xl leading-none">{c.city}</p>
                <p
                  className={`mt-1 font-mono text-[9px] uppercase tracking-[0.16em] ${
                    active ? "text-[#c5a87c]" : "text-[#7a6b6e]"
                  }`}
                >
                  {c.region}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 border border-[#e4dbd0] bg-white p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9b7d54]">
              {corridor.city} · {corridor.region}
            </p>
            <h3 className="mt-2 font-serif text-3xl text-[#1d1517] sm:text-4xl">
              {corridor.role}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4f4346]">{corridor.detail}</p>
          </div>
          <div className="border-t border-[#eee7de] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7a6b6e]">
              Key Institutions &amp; Milestones
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {corridor.institutions.map((inst) => (
                <span
                  key={inst}
                  className="border border-[#e4dbd0] bg-[#fdfbf8] px-3 py-1.5 text-xs font-medium text-[#1d1517]"
                >
                  {inst}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Complete Career Record */}
      <section id="record" className="border-y border-[#e8e1d8] bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9b7d54]">
            Institutional Background
          </p>
          <h2 className="mt-2 font-serif text-4xl text-[#1d1517] sm:text-5xl">
            Law, Banking, Retail &amp; Venture Capital
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TRACK_RECORD.map((item) => (
              <article
                key={item.title}
                className="border border-[#e8e1d8] bg-[#fdfbf8] p-7 transition-colors hover:border-[#9b7d54]"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9b7d54]">
                  {item.period}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-[#1d1517]">{item.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-[#4f4346]">{item.summary}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 border-t border-[#e8e1d8] pt-8 sm:grid-cols-3">
            {[
              {
                icon: Scale,
                title: "Legal & Governance Rigor",
                desc: "UK Bar training applied to cap tables, cross-border M&A, and investor-ready corporate structure.",
              },
              {
                icon: Compass,
                title: "Global Distribution Access",
                desc: "Bridging South Asian and MENA founders directly to buyers, capital, and partners across London, Dubai, and Singapore.",
              },
              {
                icon: Award,
                title: "Consumer & Brand Depth",
                desc: "Firsthand experience taking a fashion-tech marketplace from zero to an international strategic acquisition.",
              },
            ].map((p) => (
              <div key={p.title} className="flex items-start gap-3">
                <p.icon className="mt-0.5 h-4 w-4 shrink-0 text-[#9b7d54]" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1d1517]">
                    {p.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#5e5255]">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Private Inquiry & LinkedIn Brief Desk */}
      <section id="connect" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9b7d54]">
              Advisory &amp; Founder Introductions
            </p>
            <h2 className="mt-2 font-serif text-4xl text-[#1d1517]">
              Connect With Romanna Dada
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4f4346]">
              Romanna manages venture, speaking, and advisory correspondence primarily through her
              verified LinkedIn profile and Flyfwd Ventures network.
            </p>

            <div className="mt-7 space-y-3 border-t border-[#e8e1d8] pt-6 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono uppercase tracking-[0.14em] text-[#7a6b6e]">
                  Primary Channel
                </span>
                <a
                  href="https://www.linkedin.com/in/romannadada"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#1d1517] underline decoration-[#9b7d54] underline-offset-4"
                >
                  linkedin.com/in/romannadada
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono uppercase tracking-[0.14em] text-[#7a6b6e]">
                  Venture Practice
                </span>
                <span className="text-[#1d1517]">Flyfwd Ventures</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono uppercase tracking-[0.14em] text-[#7a6b6e]">
                  Primary Hubs
                </span>
                <span className="text-[#1d1517]">London · Dubai · Singapore · Karachi</span>
              </div>
            </div>
          </div>

          <div className="border border-[#e4dbd0] bg-white p-6 sm:p-8 lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7a6b6e]">
              Prepare Concise LinkedIn / Advisory Note
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Consumer / Fashion Venture",
                "Cross-Border Tech Pitch",
                "Speaking & Panel",
                "Board & Advisory",
              ].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setPitchTopic(t)}
                  className={`border px-3 py-1.5 text-[11px] font-medium transition-colors ${
                    pitchTopic === t
                      ? "border-[#1d1517] bg-[#1d1517] text-white"
                      : "border-[#e4dbd0] bg-[#fdfbf8] text-[#5e5255] hover:border-[#1d1517]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6e6063]">
                  Your Name
                </label>
                <input
                  type="text"
                  value={founderName}
                  onChange={(e) => setFounderName(e.target.value)}
                  placeholder="Full name"
                  className="w-full border border-[#e4dbd0] bg-[#fdfbf8] px-3.5 py-2.5 text-xs outline-none focus:border-[#1d1517]"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6e6063]">
                  Venture / Organization
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Brand or company"
                  className="w-full border border-[#e4dbd0] bg-[#fdfbf8] px-3.5 py-2.5 text-xs outline-none focus:border-[#1d1517]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6e6063]">
                Executive Note
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share your market, traction, and reason for connecting..."
                className="w-full border border-[#e4dbd0] bg-[#fdfbf8] px-3.5 py-2.5 text-xs outline-none focus:border-[#1d1517]"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopyNote}
                className="inline-flex flex-1 items-center justify-center gap-2 border border-[#1d1517] bg-white px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1d1517] hover:bg-[#fdfbf8]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#14532d]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Note Copied" : "Copy Note"}
              </button>
              <a
                href="https://www.linkedin.com/in/romannadada"
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 bg-[#1d1517] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#fdfbf8] hover:opacity-90"
              >
                <Linkedin className="h-3.5 w-3.5" />
                Open LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e8e1d8] py-9">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 text-xs text-[#7a6b6e] sm:flex-row sm:items-center sm:px-8">
          <p className="font-serif text-lg tracking-[0.04em] text-[#1d1517]">ROMANNA DADA</p>
          <p className="text-[11px]">
            Independent Executive Profile Concept · Prepared for review by Awais Soomro
          </p>
        </div>
      </footer>
    </div>
  );
}
