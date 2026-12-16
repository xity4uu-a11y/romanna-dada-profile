"use client";

import React, { useState } from "react";
import {
  CAREER_LEDGER,
  PRESS_ARCHIVE,
  PRESS_MASTHEADS,
  VERBATIM_QUOTES,
} from "@/data/monograph";

export function MonographSite() {
  const [openEntryId, setOpenEntryId] = useState<string>("humanity-capital");
  const [quoteIdx, setQuoteIdx] = useState<number>(0);

  const activeQuote = VERBATIM_QUOTES[quoteIdx] ?? VERBATIM_QUOTES[0];

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* MINIMAL NAVIGATION — PURE GALLERY WHITE, ZERO TOP BARS OR BOXES */}
      <header className="sticky top-0 z-30 border-b border-[#eeeeeb] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#top"
            className="text-[15px] font-medium tracking-[-0.015em] text-[#111111] transition-opacity hover:opacity-65"
          >
            Romanna Dada
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-9">
            {[
              { label: "Biography", href: "#biography" },
              { label: "Career", href: "#career" },
              { label: "Perspectives", href: "#perspectives" },
              { label: "Press", href: "#press" },
              { label: "Enquiries", href: "#enquiries" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-normal text-[#595959] transition-colors hover:text-[#111111]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* COVER SPREAD — ASYMMETRIC LONDON EDITORIAL LAYOUT */}
        <section className="mx-auto max-w-[1280px] px-6 pb-20 pt-14 sm:px-10 lg:px-14 lg:pb-28 lg:pt-20">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6 lg:min-h-[600px] lg:py-4">
              <div>
                <p className="text-[13px] font-normal tracking-[0.01em] text-[#6b6b68]">
                  London · Abu Dhabi · New York · Karachi
                </p>

                <h1 className="mt-7 font-display text-[64px] leading-[0.94] tracking-[-0.02em] text-[#111111] sm:text-[82px] lg:text-[96px]">
                  Romanna
                  <br />
                  Dada
                </h1>

                <p className="mt-9 max-w-[460px] text-[17px] font-light leading-[1.68] text-[#3a3a38]">
                  UK-trained barrister, three-time exited entrepreneur, and venture
                  capital leader. Founder of Humanity Capital, creator of Haute Élan
                  and London Modest Fashion Week, and founding investor on Shark
                  Tank Pakistan.
                </p>
              </div>

              <div className="mt-14 border-t border-[#e8e8e4] pt-7 lg:mt-0">
                <div className="flex flex-wrap items-center gap-x-10 gap-y-3 text-[13px] text-[#111111]">
                  <a
                    href="#biography"
                    className="group inline-flex items-center gap-2 border-b border-[#111111] pb-1 transition-opacity hover:opacity-60"
                  >
                    <span>Read biography</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="#press"
                    className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-[#595959] transition-colors hover:border-[#111111] hover:text-[#111111]"
                  >
                    <span>Selected press archive</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/romannadada"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-transparent pb-1 text-[#595959] transition-colors hover:border-[#111111] hover:text-[#111111]"
                  >
                    <span>LinkedIn</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>

            <figure className="lg:col-span-5 lg:col-start-8">
              <div className="overflow-hidden bg-[#f4f4f1]">
                <img
                  src="/images/monograph-plinth.jpg"
                  alt="Minimalist limestone architectural study with a folded matte-black tailored cashmere coat and linen monograph"
                  className="aspect-[3/4] w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-3.5 flex items-center justify-between text-[12px] text-[#757572]">
                <span>London — Quiet tailoring &amp; editorial study</span>
                <span>Monograph I</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* QUIET EDITORIAL PRESS LINE */}
        <section
          aria-label="Published and featured in"
          className="border-y border-[#eaeae6] bg-[#fafaf8]"
        >
          <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-6 py-7 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-14">
            <span className="shrink-0 text-[12px] text-[#767672]">
              Featured in 1,000+ publications
            </span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              {PRESS_MASTHEADS.map((name) => (
                <span
                  key={name}
                  className="font-display text-[21px] tracking-[0.005em] text-[#2a2a28]"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* LONG-FORM BIOGRAPHY — LONDON MAGAZINE ESSAY FORMAT */}
        <section
          id="biography"
          className="mx-auto max-w-[1280px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <h2 className="font-display text-[44px] leading-[1.04] tracking-[-0.015em] text-[#111111] sm:text-[52px]">
                  Biography
                </h2>
                <p className="mt-5 max-w-[260px] text-[14px] font-light leading-[1.7] text-[#666662]">
                  From the English Bar and global investment banking to founding
                  London Modest Fashion Week, sovereign venture building, and
                  Shark Tank Pakistan.
                </p>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-7 lg:col-start-6">
              <p className="text-[22px] font-light leading-[1.58] tracking-[-0.01em] text-[#111111] sm:text-[24px]">
                Few careers connect English legal training, Wall Street and Gulf
                banking, Chelsea fashion galleries, and sovereign venture capital
                with quiet continuity. Across London, Dubai, Riyadh, and Pakistan,
                Romanna Dada has built and backed businesses defined by commercial
                rigour and cultural permanence.
              </p>

              <div className="space-y-6 text-[16px] font-light leading-[1.82] text-[#3d3d3a]">
                <p>
                  Originally trained as a barrister in London, Romanna began
                  building an independent investment portfolio by the age of 21,
                  going on to advise family-owned conglomerates and private
                  principals on real estate and hospitality holdings. Her
                  institutional finance career spanned Morgan Stanley, Abu Dhabi
                  Commercial Bank, QIB (UK), and Qatar Venture Capital—giving her
                  a rare dual grounding in legal governance and international
                  capital markets.
                </p>

                <p>
                  Identifying an underserved global luxury demographic long before
                  mainstream houses took notice, she founded{" "}
                  <strong className="font-medium text-[#111111]">Haute Élan</strong>{" "}
                  (publishing during her fashion tenure as Romanna Bint-Abubaker),
                  scaling a Chelsea flagship and digital marketplace representing
                  more than 150 designers worldwide. On 18–19 February 2017, she
                  staged the inaugural{" "}
                  <strong className="font-medium text-[#111111]">
                    London Modest Fashion Week
                  </strong>{" "}
                  at London’s Saatchi Gallery—bringing over 40 international
                  designers and 3,000 attendees onto the global fashion calendar
                  with coverage across <em>The Guardian</em>, <em>Bloomberg</em>,{" "}
                  <em>Harper’s Bazaar Arabia</em>, <em>The Times</em>, and the{" "}
                  <em>BBC</em>.
                </p>

                <p>
                  In February 2018, Haute Élan was acquired by Indonesian retail
                  leader{" "}
                  <strong className="font-medium text-[#111111]">HIJUP</strong>{" "}
                  in a cross-border transaction facilitated by Malaysian investor
                  Aidijuma—marking one of three companies she has founded and
                  exited. Appointed Director for UK and International Markets, she
                  led expansion across Europe, the United States, and Australia,
                  launching private labels including Nur, Nur Cosmetics, Rad, and
                  Rad Junior alongside the philanthropic WeAreOne Foundation.
                </p>

                <p>
                  Returning to institutional capital and venture creation across
                  MENA, Europe, and North America, she co-founded{" "}
                  <strong className="font-medium text-[#111111]">
                    FLYFWD Ventures
                  </strong>{" "}
                  (London, Dubai, and Singapore), led venture-building mandates
                  across Saudi Arabia’s Public Investment Fund ecosystem (BIAC) and
                  as Head of Ventures at PwC Middle East, and founded{" "}
                  <strong className="font-medium text-[#111111]">
                    Humanity Capital
                  </strong>{" "}
                  (evolving from Vitality Capital) with offices in New York, Abu
                  Dhabi, and London. In 2024, she joined{" "}
                  <strong className="font-medium text-[#111111]">
                    Shark Tank Pakistan
                  </strong>{" "}
                  as a founding investor—championing resilient founders building
                  global businesses from extreme and emerging markets.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ARCHITECTURAL MONOCHROME DIPTYCH — QUIET GALLERY INTERLUDE */}
        <section className="bg-[#f6f6f3] py-20 lg:py-28">
          <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
              <figure>
                <div className="overflow-hidden bg-[#eaeae6]">
                  <img
                    src="/images/london-gallery.jpg"
                    alt="Monochrome London Chelsea gallery interior with tall doorway and oak herringbone floor"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#e2e2dd] pt-3.5 text-[12.5px] leading-relaxed text-[#5c5c58]">
                  <span className="font-medium text-[#111111]">
                    Plate I — London, February 2017
                  </span>
                  <span>
                    Inaugural London Modest Fashion Week at Saatchi Gallery,
                    Chelsea—40+ international designers, 3,000+ attendees.
                  </span>
                </figcaption>
              </figure>

              <figure>
                <div className="overflow-hidden bg-[#eaeae6]">
                  <img
                    src="/images/atelier-tailoring.jpg"
                    alt="Monochrome fine-art still life of draped silk and structured tailored wool blazer in a quiet atelier"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#e2e2dd] pt-3.5 text-[12.5px] leading-relaxed text-[#5c5c58]">
                  <span className="font-medium text-[#111111]">
                    Plate II — Structure &amp; Commerce
                  </span>
                  <span>
                    From Chelsea retail and private-label design to cross-border
                    exits and institutional venture portfolios across MENA.
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* CAREER & VENTURES LEDGER — SWISS EDITORIAL INDEX, ZERO BOXES */}
        <section
          id="career"
          className="mx-auto max-w-[1280px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32"
        >
          <div className="flex flex-col justify-between gap-4 pb-12 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[44px] leading-[1.04] tracking-[-0.015em] text-[#111111] sm:text-[52px]">
                Career &amp; Ventures
              </h2>
            </div>
            <p className="text-[13px] text-[#757572]">
              Select any mandate to read archival notes
            </p>
          </div>

          <div className="divide-y divide-[#e6e6e2] border-y border-[#e6e6e2]">
            {CAREER_LEDGER.map((entry) => {
              const isOpen = openEntryId === entry.id;
              return (
                <div key={entry.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenEntryId(isOpen ? "" : entry.id)
                    }
                    className="group grid w-full grid-cols-12 items-baseline gap-4 py-6 text-left transition-colors hover:bg-[#fafaf8]"
                  >
                    <span className="col-span-4 text-[13px] text-[#757572] sm:col-span-3 lg:col-span-2">
                      {entry.period}
                    </span>

                    <span className="col-span-7 font-display text-[26px] leading-tight text-[#111111] sm:col-span-5 lg:col-span-4 sm:text-[30px]">
                      {entry.organization}
                    </span>

                    <span className="col-span-10 col-start-1 text-[14px] text-[#454542] sm:col-span-3 sm:col-start-auto lg:col-span-3">
                      {entry.role}
                    </span>

                    <span className="hidden whitespace-nowrap text-right text-[13px] text-[#757572] lg:col-span-2 lg:block">
                      {entry.location.split(" · ")[0].split(", ").pop()}
                    </span>

                    <span
                      aria-hidden="true"
                      className="col-span-1 col-start-12 row-start-1 text-right text-[18px] font-light text-[#757572] transition-colors group-hover:text-[#111111] sm:row-start-auto"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-12 pb-7 pt-1">
                      <div className="col-span-12 sm:col-span-9 sm:col-start-4 lg:col-span-8 lg:col-start-3">
                        <p className="max-w-2xl text-[15px] font-light leading-[1.78] text-[#454542]">
                          {entry.summary}
                        </p>
                        <p className="mt-3 text-[12px] text-[#82827e]">
                          {entry.location}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* IN HER OWN WORDS — FULL-BLEED OBSIDIAN MONOGRAPH PLATE */}
        <section
          id="perspectives"
          className="bg-[#111111] py-28 text-[#f5f5f2] lg:py-36"
        >
          <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
              <span className="text-[13px] font-light text-[#a0a09c]">
                In Her Own Words — {activeQuote.theme}
              </span>

              <div className="flex items-center gap-6" role="tablist" aria-label="Selected quotes">
                {VERBATIM_QUOTES.map((q, idx) => {
                  const selected = idx === quoteIdx;
                  return (
                    <button
                      key={q.numeral}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setQuoteIdx(idx)}
                      className={`pb-1 font-display text-[19px] transition-colors ${
                        selected
                          ? "border-b border-white text-white"
                          : "border-b border-transparent text-[#787874] hover:text-[#d6d6d2]"
                      }`}
                    >
                      {q.numeral}
                    </button>
                  );
                })}
              </div>
            </div>

            <blockquote className="mt-12 lg:mt-16">
              <p className="font-display text-[36px] leading-[1.18] tracking-[-0.01em] text-white sm:text-[48px] lg:text-[58px]">
                “{activeQuote.quote}”
              </p>
              <footer className="mt-10 text-[14px] font-light text-[#a0a09c]">
                — Romanna Dada · {activeQuote.attribution}
              </footer>
            </blockquote>
          </div>
        </section>

        {/* SELECTED PRESS & SPEAKING ARCHIVE — DIRECT VERIFIED LINKS */}
        <section
          id="press"
          className="mx-auto max-w-[1280px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[44px] leading-[1.04] tracking-[-0.015em] text-[#111111] sm:text-[52px]">
                Press &amp;
                <br />
                Speaking
              </h2>
              <p className="mt-5 max-w-[270px] text-[14px] font-light leading-[1.7] text-[#666662]">
                Selected published profiles, conference keynotes, and archival
                reporting spanning London, Riyadh, Dubai, and Karachi.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#e6e6e2] border-t border-[#e6e6e2]">
                {PRESS_ARCHIVE.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid grid-cols-12 items-baseline gap-4 py-5 transition-colors hover:bg-[#fafaf8]"
                  >
                    <span className="col-span-2 text-[13px] text-[#787874] sm:col-span-1">
                      {item.year}
                    </span>
                    <span className="col-span-9 sm:col-span-3 text-[13.5px] font-medium text-[#111111]">
                      {item.publication}
                    </span>
                    <span className="col-span-11 col-start-1 text-[15px] font-light text-[#454542] transition-colors group-hover:text-[#111111] sm:col-span-7 sm:col-start-auto">
                      {item.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="col-span-1 col-start-12 row-start-1 text-right text-[14px] text-[#787874] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#111111] sm:row-start-auto"
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET ENQUIRIES & COLOPHON */}
      <footer
        id="enquiries"
        className="border-t border-[#e6e6e2] bg-[#fafaf8] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[40px] leading-[1.06] text-[#111111] sm:text-[46px]">
                Enquiries
              </h2>
              <p className="mt-4 max-w-sm text-[15px] font-light leading-[1.7] text-[#595956]">
                For keynote invitations, board advisory, media requests, or
                correspondence via Humanity Capital.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="divide-y divide-[#e2e2dd] border-t border-[#e2e2dd]">
                {[
                  {
                    label: "Humanity Capital",
                    detail: "humanitycapital.us",
                    href: "https://humanitycapital.us",
                  },
                  {
                    label: "LinkedIn",
                    detail: "linkedin.com/in/romannadada",
                    href: "https://www.linkedin.com/in/romannadada",
                  },
                  {
                    label: "LEAP Speaker Directory",
                    detail: "onegiantleap.com/speakers/romanna-dada",
                    href: "https://onegiantleap.com/speakers/romanna-dada",
                  },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-4 text-[14px] transition-colors hover:text-[#111111]"
                  >
                    <span className="font-medium text-[#111111]">
                      {link.label}
                    </span>
                    <span className="flex items-center gap-2 text-[13px] font-light text-[#666662] group-hover:text-[#111111]">
                      <span>{link.detail}</span>
                      <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-20 flex flex-col justify-between gap-3 border-t border-[#e6e6e2] pt-8 text-[12px] text-[#7a7a76] sm:flex-row sm:items-center">
            <span>Romanna Dada</span>
            <span>London · Abu Dhabi · New York · Karachi</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
