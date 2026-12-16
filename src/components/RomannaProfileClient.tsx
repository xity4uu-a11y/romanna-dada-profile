"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Globe2,
  Linkedin,
  Play,
  Quote,
  Scale,
} from "lucide-react";

interface ClipItem {
  id: string;
  outlet: string;
  label: string;
  title: string;
  quote: string;
}

const CLIPS: ClipItem[] = [
  {
    id: "D1icFFaMKsU",
    outlet: "myco · Shark Stories",
    label: "Feature Film",
    title: "Romanna Dada — From Barrister & Morgan Stanley to Global Investor",
    quote:
      "Over two decades spanning the UK Bar, investment banking, fashion-tech exits, and frontier venture investing.",
  },
  {
    id: "SdoqHxC4ZDg",
    outlet: "Extreme Entrepreneurship",
    label: "Verbatim Thesis",
    title: 'Shark Tank Pakistan’s Romanna Dada: "Extreme Entrepreneurs = Gold Dust"',
    quote:
      "“Extreme entrepreneurs are for me like gold dust. If you can struggle and survive there, you can struggle and survive anywhere.”",
  },
  {
    id: "RZXgKUSSSXU",
    outlet: "myco · Shark Tank Pakistan",
    label: "In The Tank",
    title: "Evaluating Cross-Border Brands & Global Ambition on Shark Tank Pakistan",
    quote:
      "“No one can do anything to stop you getting a message out. You can penetrate any market in the world from wherever you are.”",
  },
];

const PASSPORT_CITIES = [
  {
    id: "london",
    code: "LHR · UK",
    city: "London",
    era: "Law, Banking & Couture",
    x: 22,
    y: 30,
    headline: "UK Bar, Morgan Stanley & London Modest Fashion Week",
    story:
      "Trained as a barrister in the United Kingdom before stepping into investment banking at Morgan Stanley and QIB (UK). Later launched Haute Élan and London Modest Fashion Week from London—challenging mainstream high-street houses like Zara, COS, and Mango on speed and global aesthetic.",
    tags: ["UK Barrister", "Morgan Stanley", "QIB (UK)", "London Modest Fashion Week"],
  },
  {
    id: "gulf",
    code: "DXB / RUH · GCC",
    city: "Dubai & Riyadh",
    era: "Sovereign & MENA Venture",
    x: 49,
    y: 48,
    headline: "Regional Capital, PwC Middle East & Saudi Ecosystems",
    story:
      "Operated across regional financial institutions including Abu Dhabi Commercial Bank and Qatar Venture Capital, managing hospitality and real estate portfolios for UHNW families—later leading venture initiatives across PwC Middle East, Saudi Arabia, and MITEF Pan Arab.",
    tags: ["PwC Middle East Ventures", "ADCB & Qatar VC", "MITEF Saudi / Pan Arab", "UHNW Advisory"],
  },
  {
    id: "pakistan",
    code: "KHI · PK",
    city: "Karachi",
    era: "Frontier Grit & Television",
    x: 64,
    y: 44,
    headline: "Shark Tank Pakistan — Backing 'Gold Dust' Founders",
    story:
      "Joined the founding investor panel on Season 1 of Shark Tank Pakistan (Green Entertainment & myco), hunting for resilient founders forged in hard markets who can scale consumer, luxury, and tech exports worldwide.",
    tags: ["Shark Tank Pakistan", "Extreme Entrepreneurs", "Global Export Brands", "Founder Governance"],
  },
  {
    id: "sea",
    code: "KUL / SIN · SEA",
    city: "Kuala Lumpur & Singapore",
    era: "2018 Exit & Scale Corridor",
    x: 82,
    y: 66,
    headline: "2018 Haute Élan Acquisition & Flyfwd Ventures",
    story:
      "Completed the 2018 strategic exit of Haute Élan to Indonesian modest fashion leader HIJUP and members of the Malaysian Royal Family. Today serves as General Partner at Flyfwd Ventures bridging London, Dubai, and Singapore.",
    tags: ["2018 Strategic Exit", "HIJUP & Malaysian Royals", "Flyfwd Ventures GP", "Asia Scale Hub"],
  },
];

const PRESS_QUOTES = [
  {
    source: "Extreme Entrepreneurship",
    quote:
      "Extreme entrepreneurs are for me like gold dust. Because you're in a market where it's super tough—if you can struggle and survive there, you can struggle and survive anywhere.",
  },
  {
    source: "Extreme Entrepreneurship",
    quote:
      "With this new globalized world and access to the internet, really no one can do anything to stop you getting a message out. You can penetrate any market in the world from wherever you are.",
  },
  {
    source: "Arabian Business · On Haute Élan",
    quote:
      "To accelerate our growth we need to compete with the mainstream market—Zara, COS, Mango and Jigsaw all produce modest daywear. To compete, we need to be faster.",
  },
];

export function RomannaProfileClient() {
  const [activeClip, setActiveClip] = useState<ClipItem>(CLIPS[0]);
  const [playing, setPlaying] = useState(false);
  const [activeCity, setActiveCity] = useState(PASSPORT_CITIES[0]);

  const [selectedLens, setSelectedLens] = useState("Global Consumer & Modest Luxury");
  const [senderName, setSenderName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [pitchNote, setPitchNote] = useState("");
  const [copied, setCopied] = useState(false);

  const linkedinNote = `Dear Romanna,\n\nI loved your perspective on "extreme entrepreneurs" penetrating global markets from tough ecosystems. Reaching out regarding ${selectedLens} (${brandName || "our brand"}):\n\n${
    pitchNote || "[2 sharp lines on traction, export edge, and why your cross-border lens matters]"
  }\n\nWarm regards,\n${senderName || "[Your Name]"}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(linkedinNote);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#0e090b] text-[#faf6f0]">
      {/* Couture Issue Masthead */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0e090b]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="font-serif text-xl tracking-[0.14em] text-[#faf6f0] sm:text-2xl">
              ROMANNA DADA
            </span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.22em] text-[#c8a97e] md:inline">
              LHR · DXB · KUL · KHI
            </span>
          </a>

          <nav className="hidden items-center gap-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[#bfb4b8] md:flex">
            <a href="#words" className="transition-colors hover:text-[#c8a97e]">
              In Her Words
            </a>
            <a href="#dossier" className="transition-colors hover:text-[#c8a97e]">
              2018 Exit
            </a>
            <a href="#passport" className="transition-colors hover:text-[#c8a97e]">
              Global Passport
            </a>
            <a
              href="#salon"
              className="border border-[#c8a97e] px-4 py-2 text-[#c8a97e] transition-colors hover:bg-[#c8a97e] hover:text-[#0e090b]"
            >
              Advisory Salon
            </a>
          </nav>
        </div>
      </header>

      {/* VOGUE-ISSUE FULL-DRAMA EDITORIAL COVER */}
      <section id="top" className="relative overflow-hidden border-b border-white/10">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 78% 28%, rgba(200,169,126,0.22), transparent 52%), radial-gradient(circle at 18% 82%, rgba(92,29,46,0.45), transparent 50%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 lg:pb-24 lg:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#c8a97e]">
            <span>Barrister · Ex-Morgan Stanley · Exited Founder · General Partner</span>
            <span className="text-[#a39499]">Forbes Featured · 1,000+ Press Appearances</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Couture Cover Column */}
            <div className="lg:col-span-7">
              <h1 className="font-serif text-6xl font-normal leading-[0.94] tracking-tight text-white sm:text-7xl lg:text-[92px]">
                Romanna
                <span className="block italic text-[#c8a97e]">Dada</span>
              </h1>

              {/* Real Verbatim Signature Quote Right In The Hero */}
              <blockquote className="mt-8 border-l-2 border-[#c8a97e] pl-5">
                <p className="font-serif text-xl italic leading-relaxed text-[#f0e9df] sm:text-2xl">
                  &ldquo;Extreme entrepreneurs are for me like gold dust. If you can struggle and
                  survive there, you can struggle and survive anywhere.&rdquo;
                </p>
                <footer className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#c8a97e]">
                  — Romanna Dada · Extreme Entrepreneurship Interview
                </footer>
              </blockquote>

              <p className="mt-7 max-w-xl text-sm leading-relaxed text-[#c9bec2] sm:text-[15px]">
                Trained at the UK Bar and <strong className="text-white">Morgan Stanley</strong>.
                Built <strong className="text-white">Haute Élan</strong> and{" "}
                <strong className="text-white">London Modest Fashion Week</strong>, completing a
                landmark <strong className="text-white">2018 exit</strong> to HIJUP and members of
                the Malaysian Royal Family. General Partner at{" "}
                <strong className="text-white">Flyfwd Ventures</strong> and founding Shark on{" "}
                <strong className="text-white">Shark Tank Pakistan</strong>.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#words"
                  onClick={() => setPlaying(true)}
                  className="inline-flex items-center gap-2.5 bg-[#c8a97e] px-7 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#0e090b] transition-opacity hover:opacity-90"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch Shark Stories
                </a>
                <a
                  href="https://www.linkedin.com/in/romannadada"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 border border-white/25 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#faf6f0] transition-colors hover:border-[#c8a97e] hover:text-[#c8a97e]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right: Layered Editorial Composition (Mayfair Plate + Real Video Preview Inset) */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:ml-auto lg:mr-0">
                <div className="border border-[#c8a97e]/35 bg-[#171013] p-3">
                  <div className="overflow-hidden">
                    <img
                      src="/images/mayfair-archway.jpg"
                      alt="Mayfair Georgian limestone gallery interior with draped silk and bronze vessel"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-[#b4a6ab]">
                    <span>London · Dubai · Singapore</span>
                    <span className="text-[#c8a97e]">Flyfwd Ventures</span>
                  </div>
                </div>

                {/* Floating Real Shark Stories Inset Card */}
                <a
                  href="#words"
                  onClick={() => {
                    setActiveClip(CLIPS[0]);
                    setPlaying(true);
                  }}
                  className="group mt-4 flex items-center gap-3.5 border border-[#c8a97e]/50 bg-[#1a1115]/95 p-3 backdrop-blur-md transition-colors hover:border-[#c8a97e] sm:absolute sm:-bottom-6 sm:-left-10 sm:mt-0 sm:w-72"
                >
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden bg-black">
                    <img
                      src={`https://i.ytimg.com/vi/${CLIPS[0].id}/mqdefault.jpg`}
                      alt="Romanna Dada Shark Stories"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-[#c8a97e]">
                      <Play className="h-4 w-4 fill-current" />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#c8a97e]">
                      Watch · myco
                    </p>
                    <p className="mt-0.5 truncate font-serif text-sm text-white">
                      Shark Stories Feature
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IN HER OWN WORDS — REAL PLAYABLE VIDEO REEL & VERBATIM PRESS QUOTES */}
      <section id="words" className="bg-[#faf6f0] py-20 text-[#1a1215]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e3d9cc] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8d6b42]">
                01 · Direct Voice &amp; Press
              </p>
              <h2 className="mt-2 font-serif text-4xl text-[#1a1215] sm:text-5xl">
                In Her Own Words
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#5c4f53]">
              Real television spotlights and verbatim interviews across Shark Tank Pakistan,
              Extreme Entrepreneurship, Forbes, and Arabian Business.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Real Cinema Embed */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#dfd4c6] bg-[#0e090b]">
                <div className="relative aspect-video w-full">
                  {playing ? (
                    <iframe
                      key={activeClip.id}
                      src={`https://www.youtube-nocookie.com/embed/${activeClip.id}?autoplay=1&rel=0&modestbranding=1`}
                      title={activeClip.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlaying(true)}
                      className="group relative h-full w-full text-left"
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${activeClip.id}/hqdefault.jpg`}
                        alt={activeClip.title}
                        className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e090b]/90 via-[#0e090b]/25 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#c8a97e] bg-[#0e090b]/80 text-[#c8a97e] transition-all group-hover:scale-110 group-hover:bg-[#c8a97e] group-hover:text-[#0e090b]">
                          <Play className="ml-1 h-7 w-7 fill-current" />
                        </span>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c8a97e]">
                          {activeClip.outlet}
                        </span>
                        <h3 className="mt-1.5 font-serif text-2xl leading-snug">
                          {activeClip.title}
                        </h3>
                      </div>
                    </button>
                  )}
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#150e11] px-5 py-4 text-xs text-[#d6cbd0]">
                  <p className="italic">{activeClip.quote}</p>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeClip.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#c8a97e] hover:underline"
                  >
                    YouTube
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Clip Selector Row */}
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {CLIPS.map((clip) => (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => {
                      setActiveClip(clip);
                      setPlaying(true);
                    }}
                    className={`border p-3.5 text-left transition-colors ${
                      clip.id === activeClip.id
                        ? "border-[#1a1215] bg-[#1a1215] text-white"
                        : "border-[#dfd4c6] bg-white text-[#1a1215] hover:border-[#1a1215]"
                    }`}
                  >
                    <p
                      className={`font-mono text-[9px] uppercase tracking-[0.16em] ${
                        clip.id === activeClip.id ? "text-[#c8a97e]" : "text-[#8d6b42]"
                      }`}
                    >
                      {clip.label}
                    </p>
                    <p className="mt-1 line-clamp-2 font-serif text-sm leading-snug">
                      {clip.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Verbatim Press Quotes Column */}
            <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
              {PRESS_QUOTES.map((item, idx) => (
                <figure
                  key={idx}
                  className="border border-[#e3d9cc] bg-white p-6"
                >
                  <Quote className="h-4 w-4 text-[#c8a97e]" />
                  <blockquote className="mt-3 font-serif text-lg italic leading-relaxed text-[#1a1215]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d6b42]">
                    {item.source}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THE HAUTE ÉLAN 2018 EXIT EDITORIAL SPREAD */}
      <section id="dossier" className="border-y border-white/10 bg-[#140d10] py-20 text-[#faf6f0]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c8a97e]">
                02 · Landmark Operating Exit
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-white sm:text-5xl">
                Haute Élan &amp; The 2018 Acquisition
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#c9bec2]">
                Taking an underserved global luxury segment from a London startup into an
                international modest fashion powerhouse—before executing a cross-border strategic
                exit to Southeast Asia&apos;s leading modest e-commerce platform and Malaysian
                royal investors.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              {[
                {
                  metric: "London",
                  title: "Category Pioneer",
                  copy: "Launched Haute Élan alongside London Modest Fashion Week to put luxury modest houses onto global retail rails.",
                },
                {
                  metric: "1,000+",
                  title: "Global Press",
                  copy: "Multiple Forbes features and over 1,000 international press appearances spotlighting the global modest economy.",
                },
                {
                  metric: "2018",
                  title: "Strategic Exit",
                  copy: "Acquired via a joint strategic transaction involving HIJUP Indonesia and members of the Malaysian Royal Family.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="border border-[#c8a97e]/25 bg-[#0e090b] p-6"
                >
                  <p className="font-serif text-4xl italic text-[#c8a97e]">{card.metric}</p>
                  <h3 className="mt-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#b9adb1]">{card.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 4-CAPITAL GLOBAL PASSPORT WITH FLIGHT ARCS */}
      <section id="passport" className="bg-[#faf6f0] py-20 text-[#1a1215]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e3d9cc] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8d6b42]">
                03 · Cross-Border Capital Passport
              </p>
              <h2 className="mt-2 font-serif text-4xl text-[#1a1215] sm:text-5xl">
                London → Dubai → Karachi → Kuala Lumpur
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7a6b6e]">
              <Globe2 className="h-3.5 w-3.5 text-[#8d6b42]" />
              Select A Capital Stamp
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Custom Interactive SVG Flight Corridor Map */}
            <div className="border border-[#dfd4c6] bg-[#140d10] p-6 text-white lg:col-span-7">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#c8a97e]">
                <span>Active Operating Corridors</span>
                <span>UK · GCC · PK · SEA</span>
              </div>

              <div className="relative mt-4 aspect-[16/10] w-full border border-white/10 bg-[#0e090b]">
                <svg viewBox="0 0 100 72" className="h-full w-full">
                  {[18, 36, 54].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="100"
                      y2={y}
                      stroke="rgba(200,169,126,0.08)"
                      strokeWidth="0.25"
                    />
                  ))}
                  {/* Stylized Couture Route Arcs */}
                  <path
                    d="M 22 30 Q 35 20 49 48"
                    fill="none"
                    stroke="#c8a97e"
                    strokeWidth="0.45"
                    strokeDasharray="1.6 1.2"
                  />
                  <path
                    d="M 49 48 Q 57 38 64 44"
                    fill="none"
                    stroke="#c8a97e"
                    strokeWidth="0.45"
                    strokeDasharray="1.6 1.2"
                  />
                  <path
                    d="M 64 44 Q 76 46 82 66"
                    fill="none"
                    stroke="#c8a97e"
                    strokeWidth="0.45"
                    strokeDasharray="1.6 1.2"
                  />
                  <path
                    d="M 22 30 Q 55 12 82 66"
                    fill="none"
                    stroke="rgba(200,169,126,0.25)"
                    strokeWidth="0.3"
                  />
                </svg>

                {PASSPORT_CITIES.map((c) => {
                  const selected = c.id === activeCity.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveCity(c)}
                      style={{ left: `${c.x}%`, top: `${c.y}%` }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 text-left"
                    >
                      <span
                        className={`block h-3.5 w-3.5 rounded-full border-2 transition-transform ${
                          selected
                            ? "scale-125 border-white bg-[#c8a97e]"
                            : "border-[#c8a97e] bg-[#0e090b] group-hover:scale-125"
                        }`}
                      />
                      <span
                        className={`mt-1.5 block whitespace-nowrap border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
                          selected
                            ? "border-[#c8a97e] bg-[#c8a97e] font-semibold text-[#0e090b]"
                            : "border-white/20 bg-[#0e090b]/90 text-[#e5ddd5]"
                        }`}
                      >
                        {c.city}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {PASSPORT_CITIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveCity(c)}
                    className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      c.id === activeCity.id
                        ? "border-[#c8a97e] bg-[#c8a97e] font-semibold text-[#0e090b]"
                        : "border-white/15 text-[#bfb4b8] hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>

            {/* Active City Dossier */}
            <div className="flex flex-col justify-between border border-[#dfd4c6] bg-white p-7 sm:p-9 lg:col-span-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8d6b42]">
                  {activeCity.code} · {activeCity.era}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-[#1a1215]">{activeCity.headline}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#4f4346]">{activeCity.story}</p>
              </div>

              <div className="mt-7 border-t border-[#ece3d8] pt-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7a6b6e]">
                  Verified Institutions
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeCity.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#e3d9cc] bg-[#faf6f0] px-2.5 py-1 text-xs font-medium text-[#1a1215]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3-Pillar Edge Strip */}
          <div className="mt-10 grid grid-cols-1 gap-5 border-t border-[#e3d9cc] pt-8 md:grid-cols-3">
            {[
              {
                icon: Scale,
                title: "Barrister & Banking Discipline",
                body: "UK Bar rigor and Morgan Stanley deal execution applied to cap tables, M&A, and founder governance.",
              },
              {
                icon: Award,
                title: "Exited Fashion-Tech Operator",
                body: "Lived the full founder cycle—scaling lean operations across Asia and exiting globally in 2018.",
              },
              {
                icon: Globe2,
                title: "Cross-Border Market Access",
                body: "Bridging emerging-market founders directly to investors and retail corridors in London, GCC, and Asia.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-[#8d6b42]" />
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1a1215]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#5c4f53]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIVATE ADVISORY & LINKEDIN SALON */}
      <section id="salon" className="border-t border-white/10 bg-[#0e090b] py-20 text-[#faf6f0]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c8a97e]">
              04 · Advisory &amp; Founder Salon
            </p>
            <h2 className="mt-2 font-serif text-4xl text-white sm:text-5xl">
              Connect With Romanna
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#bfb4b8]">
              Romanna manages venture, speaking, and board introductions via her verified LinkedIn
              profile and Flyfwd Ventures network.
            </p>
            <div className="mt-7 border-t border-white/12 pt-5">
              <a
                href="https://www.linkedin.com/in/romannadada"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#c8a97e] underline underline-offset-4 hover:text-white"
              >
                linkedin.com/in/romannadada
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="border border-white/12 bg-[#160f12] p-6 sm:p-8 lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c8a97e]">
              Draft A Crisp LinkedIn Introduction
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Global Consumer & Modest Luxury",
                "Frontier Tech / Seed Pitch",
                "Keynote & Global Panel",
                "Board & Sovereign Advisory",
              ].map((lens) => (
                <button
                  key={lens}
                  type="button"
                  onClick={() => setSelectedLens(lens)}
                  className={`border px-3 py-1.5 text-[11px] transition-colors ${
                    selectedLens === lens
                      ? "border-[#c8a97e] bg-[#c8a97e] font-medium text-[#0e090b]"
                      : "border-white/15 text-[#bfb4b8] hover:border-white/40"
                  }`}
                >
                  {lens}
                </button>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your full name"
                className="w-full border border-white/15 bg-[#0e090b] px-3.5 py-3 text-xs text-white outline-none focus:border-[#c8a97e]"
              />
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Brand or venture name"
                className="w-full border border-white/15 bg-[#0e090b] px-3.5 py-3 text-xs text-white outline-none focus:border-[#c8a97e]"
              />
            </div>

            <textarea
              rows={3}
              value={pitchNote}
              onChange={(e) => setPitchNote(e.target.value)}
              placeholder="2 concise lines on your market traction and global ambition..."
              className="mt-4 w-full border border-white/15 bg-[#0e090b] px-3.5 py-3 text-xs text-white outline-none focus:border-[#c8a97e]"
            />

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex flex-1 items-center justify-center gap-2 border border-[#c8a97e] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#c8a97e] hover:bg-[#c8a97e] hover:text-[#0e090b]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied for LinkedIn" : "Copy Note"}
              </button>
              <a
                href="https://www.linkedin.com/in/romannadada"
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 bg-[#c8a97e] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#0e090b] hover:opacity-90"
              >
                <Linkedin className="h-3.5 w-3.5" />
                Open LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0e090b] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-5 text-xs text-[#8d7f84] sm:flex-row sm:items-center sm:px-8">
          <span className="font-serif text-base tracking-[0.12em] text-white">ROMANNA DADA</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
            Bespoke Executive Concept · Crafted by Awais Soomro
          </span>
        </div>
      </footer>
    </div>
  );
}
