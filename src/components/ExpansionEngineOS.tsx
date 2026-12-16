"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  FileText,
  Globe2,
  Layers,
  Linkedin,
  Printer,
  Scale,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import {
  CORRIDORS,
  LEGAL_CHECKLIST,
  ORIGINS,
  PRODUCT_CATEGORIES,
  simulateCorridor,
  type CategoryId,
  type ChannelId,
  type CorridorId,
  type FxRates,
  type OriginId,
} from "@/lib/trade-engine";
import {
  PositioningScatterPlot,
  TwelveMonthProjectionChart,
  UnitWaterfallChart,
} from "./CorridorCharts";

type WorkspaceTab = "simulator" | "positioning" | "legal" | "dossier";

const DEFAULT_FX: FxRates = {
  USD: 1,
  GBP: 0.785,
  AED: 3.6725,
  SAR: 3.75,
  MYR: 4.44,
  PKR: 278.5,
  EUR: 0.92,
};

export function ExpansionEngineOS() {
  const [tab, setTab] = useState<WorkspaceTab>("simulator");

  // Live FX state from /api/fx
  const [fx, setFx] = useState<FxRates>(DEFAULT_FX);
  const [fxMeta, setFxMeta] = useState<{ source: "live" | "reference"; updatedAt: string }>({
    source: "reference",
    updatedAt: "",
  });

  useEffect(() => {
    let mounted = true;
    fetch("/api/fx")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!mounted || !data?.rates) return;
        setFx(data.rates);
        setFxMeta({
          source: data.source === "live" ? "live" : "reference",
          updatedAt: data.updatedAt || "",
        });
      })
      .catch(() => {
        // retain reference rates silently
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Live Trade Engine Controls
  const [brandName, setBrandName] = useState("Maison Lahore");
  const [categoryId, setCategoryId] = useState<CategoryId>("modest_couture");
  const [originId, setOriginId] = useState<OriginId>("pakistan");
  const [channel, setChannel] = useState<ChannelId>("d2c");
  const [factoryCostUsd, setFactoryCostUsd] = useState(42);
  const [retailPriceUsd, setRetailPriceUsd] = useState(245);
  const [monthlyUnits, setMonthlyUnits] = useState(300);
  const [hasOriginCert, setHasOriginCert] = useState(true);
  const [includeCac, setIncludeCac] = useState(true);
  const [selectedCorridor, setSelectedCorridor] = useState<CorridorId>("london");

  // Positioning sliders
  const [craftIndex, setCraftIndex] = useState(84);
  const [leadWeeks, setLeadWeeks] = useState(4.5);

  // Legal due-diligence checklist state
  const [checkedLegal, setCheckedLegal] = useState<Record<string, boolean>>({
    "uk-dcts": true,
    "uk-vat-135": true,
    "uae-cif": true,
    "global-ip": false,
  });
  const [legalFilter, setLegalFilter] = useState<CorridorId | "all" | "global">("all");
  const [copiedMemo, setCopiedMemo] = useState(false);

  const activeCategory =
    PRODUCT_CATEGORIES.find((c) => c.id === categoryId) ?? PRODUCT_CATEGORIES[0];
  const activeOrigin = ORIGINS.find((o) => o.id === originId) ?? ORIGINS[0];

  const handleCategoryChange = (nextId: CategoryId) => {
    setCategoryId(nextId);
    const cat = PRODUCT_CATEGORIES.find((c) => c.id === nextId);
    if (cat) {
      setFactoryCostUsd(cat.defaultFactoryUsd);
      setRetailPriceUsd(cat.defaultRetailUsd);
      setCraftIndex(cat.craftScore);
      setLeadWeeks(cat.leadTimeWeeks);
    }
  };

  // Run real-time simulation across all 4 Romanna Dada corridors simultaneously
  const results = useMemo(() => {
    const inputs = {
      brandName,
      categoryId,
      originId,
      channel,
      factoryCostUsd,
      retailPriceUsd,
      monthlyUnits,
      hasOriginCert,
      includeCac,
    };
    return CORRIDORS.map((corridor) => simulateCorridor(inputs, corridor, fx));
  }, [
    brandName,
    categoryId,
    originId,
    channel,
    factoryCostUsd,
    retailPriceUsd,
    monthlyUnits,
    hasOriginCert,
    includeCac,
    fx,
  ]);

  // Also compare all 3 channels for the currently selected corridor
  const channelComparison = useMemo(() => {
    const spec = CORRIDORS.find((c) => c.id === selectedCorridor) ?? CORRIDORS[0];
    return (["d2c", "marketplace", "wholesale"] as ChannelId[]).map((ch) => ({
      channel: ch,
      label:
        ch === "d2c"
          ? "Direct-to-Consumer"
          : ch === "marketplace"
          ? spec.marketplaceName
          : `Wholesale (${spec.wholesaleMultiplier}×)`,
      res: simulateCorridor(
        {
          brandName,
          categoryId,
          originId,
          channel: ch,
          factoryCostUsd,
          retailPriceUsd,
          monthlyUnits,
          hasOriginCert,
          includeCac,
        },
        spec,
        fx
      ),
    }));
  }, [
    selectedCorridor,
    brandName,
    categoryId,
    originId,
    factoryCostUsd,
    retailPriceUsd,
    monthlyUnits,
    hasOriginCert,
    includeCac,
    fx,
  ]);

  const activeResult =
    results.find((r) => r.corridor.id === selectedCorridor) ?? results[0];

  const bestCorridor = useMemo(
    () =>
      [...results].sort((a, b) => b.contributionMarginPct - a.contributionMarginPct)[0],
    [results]
  );

  const londonResult = results.find((r) => r.corridor.id === "london") ?? results[0];

  const governanceScore = useMemo(() => {
    const total = LEGAL_CHECKLIST.reduce((acc, i) => acc + i.weight, 0);
    const earned = LEGAL_CHECKLIST.reduce(
      (acc, i) => acc + (checkedLegal[i.id] ? i.weight : 0),
      0
    );
    return Math.round((earned / total) * 100);
  }, [checkedLegal]);

  const totalFourMarketAnnualProfit = useMemo(() => {
    // 12-month ramp factor sum = 12.07
    return results.reduce((sum, r) => sum + r.monthlyNetProfitUsd * 12.07, 0);
  }, [results]);

  const positioningDiagnosis = useMemo(() => {
    if (retailPriceUsd >= 140 && retailPriceUsd <= 340 && craftIndex >= 68) {
      return {
        badge: "PRIME MODEST LUXURY WHITE SPACE",
        color: "text-[#115e3c]",
        copy: "Positioned cleanly above Zara/Mango mass-market pricing while undercutting Net-a-Porter entry barriers. Strong direct D2C pricing power across London and Dubai.",
      };
    }
    if (retailPriceUsd < 110) {
      return {
        badge: "HIGH-STREET COMPRESSION ZONE",
        color: "text-[#8d6b42]",
        copy: "Competing head-on with Zara, COS, and Mango on price. Air-freight + 20% UK VAT compresses D2C margins unless shipping consolidated 3PL inventory or expanding AOV via bundles.",
      };
    }
    if (retailPriceUsd > 340) {
      return {
        badge: "ATELIER / PRESTIGE TIER",
        color: "text-[#5c1d2e]",
        copy: "Entering Ounass & Net-a-Porter luxury territory. Requires bespoke editorial direction, verified UKIPO/Madrid IP protection, and showroom wholesale alongside direct D2C.",
      };
    }
    return {
      badge: "CONTEMPORARY BRIDGE TIER",
      color: "text-[#140f12]",
      copy: "Balanced accessible-luxury pricing. Pair distinct fabrication and faster 3–5 week replenishment cadence to outperform slower seasonal luxury houses.",
    };
  }, [retailPriceUsd, craftIndex]);

  const toggleLegal = (id: string) => {
    setCheckedLegal((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredLegal =
    legalFilter === "all"
      ? LEGAL_CHECKLIST
      : LEGAL_CHECKLIST.filter((i) => i.corridor === legalFilter);

  const dossierBriefText = `FLYFWD CORRIDOR EXPANSION BRIEF — ${brandName.toUpperCase()}
Category: ${activeCategory.label} (HS ${activeCategory.hsCode})
Manufacturing Origin: ${activeOrigin.label}${originId === "pakistan" && hasOriginCert ? " [UK DCTS 0% Eligible]" : ""}
Channel: ${channel.toUpperCase()} | Ex-Factory: $${factoryCostUsd} | Target Retail: $${retailPriceUsd} | Volume: ${monthlyUnits} pcs/mo/market

4-CORRIDOR UNIT ECONOMICS (LIVE FX):
${results
  .map(
    (r) =>
      `• ${r.corridor.city} (${r.corridor.symbol}${r.psychologicalLocalPrice}): ${r.contributionMarginPct.toFixed(1)}% Net Margin | $${r.contributionProfitUsd.toFixed(2)}/unit | Duty ${r.effectiveDutyPct}%`
  )
  .join("\n")}

Lead Entry Corridor: ${bestCorridor.corridor.city} (${bestCorridor.contributionMarginPct.toFixed(1)}% contribution margin)
UK DCTS Annual Tariff Relief: $${Math.round(londonResult.annualizedDctsSavingsUsd).toLocaleString("en-US")}/yr
Institutional Legal Readiness: ${governanceScore}%`;

  const handleCopyMemo = async () => {
    try {
      await navigator.clipboard.writeText(dossierBriefText);
      setCopiedMemo(true);
      setTimeout(() => setCopiedMemo(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#140f12]">
      {/* TOP OS BAR — LIVE FX & WORKSPACE SWITCHER */}
      <header className="no-print sticky top-0 z-40 border-b border-[#e2dad0] bg-[#f7f4ee]/95 backdrop-blur-xl">
        {/* Live FX Status Micro-Bar */}
        <div className="border-b border-[#251d21] bg-[#140f12] text-[#e7dfd4]">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 font-mono text-[10px] tracking-[0.14em] sm:px-6">
            <div className="flex items-center gap-2">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  fxMeta.source === "live" ? "bg-[#34d399]" : "bg-[#c8a97e]"
                }`}
              />
              <span className="uppercase text-[#c8a97e]">
                {fxMeta.source === "live" ? "Live FX Feed" : "Reference FX"}
              </span>
              <span className="text-white/30">|</span>
              <span>£{fx.GBP.toFixed(3)}</span>
              <span>·</span>
              <span>AED {fx.AED.toFixed(2)}</span>
              <span>·</span>
              <span>SAR {fx.SAR.toFixed(2)}</span>
              <span>·</span>
              <span>RM {fx.MYR.toFixed(2)}</span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">PKR {fx.PKR.toFixed(1)}</span>
            </div>
            <div className="hidden items-center gap-3 text-[#a79c9f] md:flex">
              <span>Prepared for Romanna Dada · Flyfwd Ventures</span>
              <a
                href="https://www.linkedin.com/in/romannadada"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#c8a97e] hover:text-white"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Main Workspace Navigation */}
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center bg-[#140f12] font-serif text-base italic text-[#c8a97e]">
              R
            </div>
            <div className="leading-none">
              <p className="font-serif text-lg font-semibold tracking-[0.04em] text-[#140f12]">
                ATELIER CORRIDOR OS
              </p>
              <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#8d6b42]">
                LHR · DXB · RUH · KUL Cross-Border Engine
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-1 bg-[#ede7dd] p-1">
            {[
              { id: "simulator" as const, label: "01 · Expansion Engine", icon: Sliders },
              { id: "positioning" as const, label: "02 · Market Positioning", icon: Compass },
              { id: "legal" as const, label: "03 · Legal & Governance", icon: Scale },
              { id: "dossier" as const, label: "04 · Boardroom Dossier", icon: FileText },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-all ${
                    active
                      ? "bg-[#140f12] font-semibold text-[#f7f4ee] shadow-sm"
                      : "text-[#574e52] hover:text-[#140f12]"
                  }`}
                >
                  <item.icon className="h-3 w-3" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* COMPACT EDITORIAL MASTHEAD (NO WASTED BIO FILLER — STRAIGHT TO UTILITY) */}
      <section className="no-print border-b border-[#e2dad0] bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-4 py-5 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8d6b42]">
              <span>Global Modest Luxury &amp; Frontier D2C Underwriting</span>
              <span className="text-[#d6cdc2]">·</span>
              <span className="text-[#115e3c]">UK DCTS 0% Tariff Ready</span>
            </div>
            <h1 className="mt-1.5 font-serif text-3xl font-normal tracking-tight text-[#140f12] sm:text-4xl">
              Model Taking A Brand From <span className="italic text-[#8d6b42]">Frontier Origin</span>{" "}
              To London, Dubai, Riyadh &amp; Kuala Lumpur.
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5c5358]">
              Inspired by Romanna Dada&apos;s operating corridors—from London Modest Fashion Week &amp;
              Haute Élan&apos;s 2018 exit to HIJUP/Malaysian royal investors, through Flyfwd Ventures
              &amp; Shark Tank Pakistan. Real customs tariffs, VAT/LVG tax rules, BNPL fees, and
              boardroom export built in.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 border border-[#e5ddd2] bg-[#faf7f2] p-2.5">
            <img
              src="/images/mayfair-archway.jpg"
              alt="Mayfair Atelier Corridor Reference"
              className="h-16 w-12 object-cover"
            />
            <div className="pr-2">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8d6b42]">
                Best Modeled Entry
              </p>
              <p className="mt-0.5 font-serif text-xl font-medium text-[#140f12]">
                {bestCorridor.corridor.city}{" "}
                <span className="font-mono text-sm font-semibold text-[#115e3c]">
                  {bestCorridor.contributionMarginPct.toFixed(1)}%
                </span>
              </p>
              <p className="font-mono text-[10px] text-[#5c5358]">
                {bestCorridor.corridor.symbol}
                {bestCorridor.psychologicalLocalPrice.toLocaleString("en-US")} retail · $
                {bestCorridor.contributionProfitUsd.toFixed(0)}/pc net
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN PRODUCT WORKSPACE CANVAS */}
      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
        {/* ================================================================ */}
        {/* WORKSPACE 01: 4-CORRIDOR LIVE EXPANSION & UNIT ECONOMICS ENGINE */}
        {/* ================================================================ */}
        {tab === "simulator" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* LEFT DARK VELVET CONTROL CONSOLE */}
            <aside className="border border-[#2a2126] bg-[#140f12] p-6 text-[#f7f4ee] lg:col-span-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c8a97e]">
                  Venture Parameters
                </span>
                <span className="font-mono text-[10px] text-[#a79c9f]">
                  HS {activeCategory.hsCode} · {activeCategory.weightKg}kg
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {/* Brand Name */}
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#a79c9f]">
                    Brand / Portfolio Company
                  </label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="Enter brand name"
                    className="w-full border border-white/15 bg-[#1e171b] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#c8a97e]"
                  />
                </div>

                {/* Category Selector */}
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#a79c9f]">
                    Product Category (Auto HS Code &amp; Weight)
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => handleCategoryChange(e.target.value as CategoryId)}
                    className="w-full border border-white/15 bg-[#1e171b] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#c8a97e]"
                  >
                    {PRODUCT_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label} (HS {c.hsCode})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Manufacturing Origin */}
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#a79c9f]">
                    Manufacturing Origin
                  </label>
                  <select
                    value={originId}
                    onChange={(e) => setOriginId(e.target.value as OriginId)}
                    className="w-full border border-white/15 bg-[#1e171b] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#c8a97e]"
                  >
                    {ORIGINS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-[11px] leading-snug text-[#c8a97e]">
                    {activeOrigin.ukDutyNote}
                  </p>
                </div>

                {/* Channel Segmented Selector */}
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#a79c9f]">
                    Distribution Channel
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: "d2c" as const, label: "Direct D2C" },
                      { id: "marketplace" as const, label: "Marketplace" },
                      { id: "wholesale" as const, label: "Wholesale" },
                    ].map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setChannel(ch.id)}
                        className={`border py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                          channel === ch.id
                            ? "border-[#c8a97e] bg-[#c8a97e] font-semibold text-[#140f12]"
                            : "border-white/15 bg-[#1e171b] text-[#bfb4b8] hover:border-white/35"
                        }`}
                      >
                        {ch.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Numeric Sliders */}
                <div className="space-y-4 border-t border-white/10 pt-5">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a79c9f]">
                        Ex-Factory Cost
                      </span>
                      <span className="font-mono font-semibold text-white">
                        ${factoryCostUsd}{" "}
                        <span className="text-[10px] text-[#a79c9f]">
                          (Rs {Math.round(factoryCostUsd * fx.PKR).toLocaleString("en-PK")})
                        </span>
                      </span>
                    </div>
                    <input
                      type="range"
                      min={8}
                      max={150}
                      step={1}
                      value={factoryCostUsd}
                      onChange={(e) => setFactoryCostUsd(Number(e.target.value))}
                      className="atelier-slider"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a79c9f]">
                        Target Global Retail
                      </span>
                      <span className="font-mono font-semibold text-[#c8a97e]">
                        ${retailPriceUsd}{" "}
                        <span className="text-[10px] text-[#a79c9f]">
                          ({(retailPriceUsd / Math.max(1, factoryCostUsd)).toFixed(1)}× markup)
                        </span>
                      </span>
                    </div>
                    <input
                      type="range"
                      min={45}
                      max={520}
                      step={5}
                      value={retailPriceUsd}
                      onChange={(e) => setRetailPriceUsd(Number(e.target.value))}
                      className="atelier-slider"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a79c9f]">
                        Target Units / Month / City
                      </span>
                      <span className="font-mono font-semibold text-white">
                        {monthlyUnits.toLocaleString("en-US")} pcs
                      </span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={2000}
                      step={25}
                      value={monthlyUnits}
                      onChange={(e) => setMonthlyUnits(Number(e.target.value))}
                      className="atelier-slider"
                    />
                  </div>
                </div>

                {/* Legal & Marketing Switches */}
                <div className="space-y-2.5 border-t border-white/10 pt-5">
                  <label className="flex cursor-pointer items-center justify-between gap-3 border border-white/12 bg-[#1c1519] px-3.5 py-2.5 text-xs">
                    <div>
                      <p className="font-medium text-white">UK DCTS / Origin Certificate</p>
                      <p className="text-[10px] text-[#a79c9f]">
                        Waives 12% UK apparel duty for Pakistan &amp; Turkey
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={hasOriginCert}
                      onChange={(e) => setHasOriginCert(e.target.checked)}
                      className="h-4 w-4 accent-[#c8a97e]"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center justify-between gap-3 border border-white/12 bg-[#1c1519] px-3.5 py-2.5 text-xs">
                    <div>
                      <p className="font-medium text-white">Include Paid Acquisition (CAC)</p>
                      <p className="text-[10px] text-[#a79c9f]">
                        Deducts realistic Meta/Google regional CAC per order
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={includeCac}
                      onChange={(e) => setIncludeCac(e.target.checked)}
                      className="h-4 w-4 accent-[#c8a97e]"
                    />
                  </label>
                </div>
              </div>
            </aside>

            {/* RIGHT LIVE ANALYTICS STAGE */}
            <div className="space-y-6 lg:col-span-8">
              {/* 4-CORRIDOR SIMULTANEOUS COMPARISON CARDS */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {results.map((r) => {
                  const active = r.corridor.id === selectedCorridor;
                  const marginColor =
                    r.verdict === "OPTIMAL"
                      ? "text-[#115e3c]"
                      : r.verdict === "VIABLE"
                      ? "text-[#8d6b42]"
                      : "text-[#991b1b]";
                  return (
                    <button
                      key={r.corridor.id}
                      type="button"
                      onClick={() => setSelectedCorridor(r.corridor.id)}
                      className={`flex flex-col justify-between border p-4 text-left transition-all ${
                        active
                          ? "border-[#140f12] bg-white shadow-[0_8px_30px_rgba(20,15,18,0.08)] ring-1 ring-[#140f12]"
                          : "border-[#e2dad0] bg-white/80 hover:border-[#8d6b42] hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8d6b42]">
                          {r.corridor.airportCode}
                        </span>
                        <span
                          className={`font-mono text-[9px] font-semibold uppercase tracking-[0.14em] ${marginColor}`}
                        >
                          {r.verdict}
                        </span>
                      </div>

                      <div className="mt-2">
                        <p className="font-serif text-2xl font-medium text-[#140f12]">
                          {r.corridor.city}
                        </p>
                        <p className="font-mono text-xs text-[#5c5358]">
                          {r.corridor.symbol}
                          {r.psychologicalLocalPrice.toLocaleString("en-US")}{" "}
                          <span className="text-[10px] text-[#8c8185]">rec. retail</span>
                        </p>
                      </div>

                      <div className="mt-4 flex items-baseline justify-between border-t border-[#efeae2] pt-3">
                        <div>
                          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8c8185]">
                            Net Margin
                          </p>
                          <p className={`font-mono text-lg font-semibold tabular-nums ${marginColor}`}>
                            {r.contributionMarginPct.toFixed(1)}%
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8c8185]">
                            Net / Unit
                          </p>
                          <p className="font-mono text-sm font-semibold tabular-nums text-[#140f12]">
                            {r.contributionProfitUsd >= 0 ? "$" : "−$"}
                            {Math.abs(r.contributionProfitUsd).toFixed(1)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[9px] text-[#6d6266]">
                        <span
                          className={`whitespace-nowrap ${
                            r.effectiveDutyPct === 0 ? "font-semibold text-[#115e3c]" : ""
                          }`}
                        >
                          {r.effectiveDutyPct === 0 ? "0% DCTS ✓" : `Duty ${r.effectiveDutyPct}%`}
                        </span>
                        <span className="truncate whitespace-nowrap text-right">
                          {r.corridor.shippingDays.replace(" Days", "d")}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* ACTIVE CORRIDOR WATERFALL DEEP-DIVE */}
              <div className="border border-[#e2dad0] bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#efeae2] pb-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8d6b42]">
                      Unit Economics Waterfall · {activeResult.corridor.city} (
                      {activeResult.corridor.airportCode})
                    </p>
                    <h2 className="mt-1 font-serif text-3xl text-[#140f12]">
                      {brandName || "Brand"} → {activeResult.corridor.city} ({channel.toUpperCase()})
                    </h2>
                    <p className="mt-1 max-w-xl text-xs text-[#5c5358]">
                      {activeResult.corridor.romannaContext}
                    </p>
                  </div>
                  <div className="border border-[#e5ddd2] bg-[#faf7f2] px-4 py-3 text-right">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7a6f73]">
                      Monthly Net ({monthlyUnits} pcs)
                    </p>
                    <p
                      className={`mt-0.5 font-serif text-3xl font-semibold tabular-nums ${
                        activeResult.monthlyNetProfitUsd >= 0
                          ? "text-[#115e3c]"
                          : "text-[#991b1b]"
                      }`}
                    >
                      {activeResult.monthlyNetProfitUsd >= 0 ? "$" : "−$"}
                      {Math.round(Math.abs(activeResult.monthlyNetProfitUsd)).toLocaleString("en-US")}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <UnitWaterfallChart result={activeResult} channel={channel} />
                </div>

                {/* Real Legal / Trade Advantage Callout */}
                {londonResult.annualizedDctsSavingsUsd > 0 && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-[#115e3c]/25 bg-[#115e3c]/[0.05] px-4 py-3 text-xs">
                    <div className="flex items-center gap-2.5 text-[#115e3c]">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      <span>
                        <strong>UK DCTS Tariff Arbitrage Active:</strong> Exporting{" "}
                        {activeCategory.shortLabel} from {activeOrigin.label.split("(")[0].trim()}{" "}
                        into London saves{" "}
                        <strong className="font-mono">
                          ${londonResult.dctsSavingsPerUnitUsd.toFixed(2)}/unit
                        </strong>{" "}
                        vs. 12% MFN duty.
                      </span>
                    </div>
                    <span className="font-mono font-semibold text-[#115e3c]">
                      +${Math.round(londonResult.annualizedDctsSavingsUsd).toLocaleString("en-US")}
                      /yr saved
                    </span>
                  </div>
                )}
              </div>

              {/* 12-MONTH CUMULATIVE CASH-FLOW CURVE ACROSS ALL 4 MARKETS */}
              <div className="border border-[#e2dad0] bg-white p-6">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-[#efeae2] pb-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8d6b42]">
                      12-Month Scale Trajectory (Hover Any Month)
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-[#140f12]">
                      Cumulative Net Contribution Across All 4 Corridors
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#7a6f73]">
                      Combined 4-Market Year-1 Net
                    </p>
                    <p className="font-mono text-base font-semibold text-[#115e3c]">
                      {totalFourMarketAnnualProfit >= 0 ? "$" : "−$"}
                      {Math.round(Math.abs(totalFourMarketAnnualProfit)).toLocaleString("en-US")}
                    </p>
                  </div>
                </div>

                <TwelveMonthProjectionChart
                  results={results}
                  selectedCorridor={selectedCorridor}
                  onSelectCorridor={setSelectedCorridor}
                />
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* WORKSPACE 02: COMPETITIVE POSITIONING & 3-CHANNEL STRATEGY      */}
        {/* ================================================================ */}
        {tab === "positioning" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="border border-[#e2dad0] bg-white p-6 sm:p-8 lg:col-span-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#efeae2] pb-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8d6b42]">
                    Global Retail Landscape
                  </p>
                  <h2 className="mt-1 font-serif text-3xl text-[#140f12]">
                    Price Architecture vs. Craft Equity Matrix
                  </h2>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a6f73]">
                  Hover benchmarks to inspect
                </span>
              </div>

              <div className="mt-6">
                <PositioningScatterPlot
                  brandName={brandName}
                  retailPriceUsd={retailPriceUsd}
                  craftIndex={craftIndex}
                />
              </div>

              {/* Channel Profit Shootout */}
              <div className="mt-8 border-t border-[#efeae2] pt-6">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8d6b42]">
                    3-Channel Unit Profit Shootout · {activeResult.corridor.city}
                  </p>
                  <div className="flex gap-1.5">
                    {CORRIDORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCorridor(c.id)}
                        className={`px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${
                          selectedCorridor === c.id
                            ? "bg-[#140f12] text-white"
                            : "bg-[#f2ede4] text-[#5c5358] hover:text-[#140f12]"
                        }`}
                      >
                        {c.airportCode}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {channelComparison.map((c) => (
                    <div
                      key={c.channel}
                      className={`border p-4 ${
                        channel === c.channel
                          ? "border-[#140f12] bg-[#faf7f2]"
                          : "border-[#e5ddd2] bg-white"
                      }`}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a6f73]">
                        {c.label}
                      </p>
                      <p className="mt-2 font-serif text-3xl text-[#140f12]">
                        {c.res.contributionProfitUsd >= 0 ? "$" : "−$"}
                        {Math.abs(c.res.contributionProfitUsd).toFixed(1)}
                        <span className="ml-1 font-mono text-xs text-[#7a6f73]">/pc</span>
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-semibold text-[#115e3c]">
                        {c.res.contributionMarginPct.toFixed(1)}% contribution
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Strategic Calibration Panel */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[#e2dad0] bg-white p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8d6b42]">
                  Live Positioning Calibration
                </p>

                <div className="mt-5 space-y-5">
                  <div>
                    <div className="mb-2 flex justify-between font-mono text-[11px]">
                      <span className="uppercase text-[#6d6266]">Retail Price</span>
                      <span className="font-semibold text-[#140f12]">${retailPriceUsd}</span>
                    </div>
                    <input
                      type="range"
                      min={45}
                      max={500}
                      step={5}
                      value={retailPriceUsd}
                      onChange={(e) => setRetailPriceUsd(Number(e.target.value))}
                      className="atelier-slider-light"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between font-mono text-[11px]">
                      <span className="uppercase text-[#6d6266]">Craft &amp; Fabric Index</span>
                      <span className="font-semibold text-[#140f12]">{craftIndex} / 100</span>
                    </div>
                    <input
                      type="range"
                      min={25}
                      max={98}
                      step={1}
                      value={craftIndex}
                      onChange={(e) => setCraftIndex(Number(e.target.value))}
                      className="atelier-slider-light"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between font-mono text-[11px]">
                      <span className="uppercase text-[#6d6266]">Restock Speed</span>
                      <span className="font-semibold text-[#140f12]">{leadWeeks} weeks</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={10}
                      step={0.5}
                      value={leadWeeks}
                      onChange={(e) => setLeadWeeks(Number(e.target.value))}
                      className="atelier-slider-light"
                    />
                  </div>
                </div>

                <div className="mt-6 border-t border-[#efeae2] pt-5">
                  <p className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${positioningDiagnosis.color}`}>
                    {positioningDiagnosis.badge}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4a4247]">
                    {positioningDiagnosis.copy}
                  </p>
                </div>
              </div>

              <div className="border border-[#2a2126] bg-[#140f12] p-6 text-[#f7f4ee]">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c8a97e]">
                  Haute Élan Operating Lesson
                </p>
                <blockquote className="mt-3 font-serif text-xl italic leading-relaxed text-white">
                  &ldquo;Mainstream retailers such as Zara, COS, Mango and Jigsaw all produce modest
                  daywear in some form. To compete, we need to be faster.&rdquo;
                </blockquote>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#a79c9f]">
                  — Romanna Dada · Arabian Business
                </p>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#cfc6c8]">
                  Current modeled replenishment speed:{" "}
                  <strong className="text-[#c8a97e]">{leadWeeks} weeks</strong>.{" "}
                  {leadWeeks <= 4
                    ? "Fast enough to capture seasonal drop demand ahead of traditional 16-week luxury cycles."
                    : "Consider nearshore/Pakistan fast-capsule runs (<= 4 weeks) on hero silhouettes."}
                </p>
              </div>
            </aside>
          </div>
        )}

        {/* ================================================================ */}
        {/* WORKSPACE 03: BARRISTER-GRADE LEGAL, TAX & IP GOVERNANCE        */}
        {/* ================================================================ */}
        {tab === "legal" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Governance Score Ring */}
            <aside className="border border-[#2a2126] bg-[#140f12] p-6 text-[#f7f4ee] lg:col-span-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c8a97e]">
                Cross-Border Diligence Score
              </p>
              <h2 className="mt-1.5 font-serif text-3xl text-white">
                Institutional &amp; Legal Readiness
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#b9adb1]">
                Built around the exact legal, customs, tax, and IP pillars a UK-trained Barrister
                and institutional VC checks before wiring seed or expansion capital.
              </p>

              {/* Radial SVG Gauge */}
              <div className="my-7 flex items-center justify-center">
                <div className="relative flex h-44 w-44 items-center justify-center">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="#c8a97e"
                      strokeWidth="8"
                      strokeDasharray={314}
                      strokeDashoffset={314 - (314 * governanceScore) / 100}
                      strokeLinecap="round"
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <p className="font-serif text-5xl text-white">{governanceScore}%</p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#c8a97e]">
                      {governanceScore >= 80
                        ? "Investor Ready"
                        : governanceScore >= 50
                        ? "In Progress"
                        : "Early Setup"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-5 text-xs text-[#cfc6c8]">
                <p className="flex items-center justify-between">
                  <span>UK DCTS 0% Origin Status</span>
                  <span className="font-mono text-[#34d399]">
                    {checkedLegal["uk-dcts"] ? "Verified" : "Pending"}
                  </span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Madrid / UKIPO Trademark</span>
                  <span className="font-mono text-[#c8a97e]">
                    {checkedLegal["global-ip"] ? "Filed" : "Priority"}
                  </span>
                </p>
                <p className="flex items-center justify-between">
                  <span>IP-Holding Parent Entity</span>
                  <span className="font-mono text-[#c8a97e]">
                    {checkedLegal["global-captable"] ? "Structured" : "Pending"}
                  </span>
                </p>
              </div>
            </aside>

            {/* Right Interactive Diligence Matrix */}
            <div className="border border-[#e2dad0] bg-white p-6 sm:p-8 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efeae2] pb-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8d6b42]">
                    Interactive Compliance Playbook
                  </p>
                  <h3 className="mt-1 font-serif text-3xl text-[#140f12]">
                    4-Corridor Tariff, VAT &amp; IP Checklist
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "all" as const, label: "All (8)" },
                    { id: "london" as const, label: "London" },
                    { id: "dubai" as const, label: "Dubai" },
                    { id: "riyadh" as const, label: "Riyadh" },
                    { id: "kuala_lumpur" as const, label: "KL" },
                    { id: "global" as const, label: "Global IP" },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setLegalFilter(f.id)}
                      className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                        legalFilter === f.id
                          ? "bg-[#140f12] text-white"
                          : "bg-[#f2ede4] text-[#5c5358] hover:text-[#140f12]"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {filteredLegal.map((item) => {
                  const done = Boolean(checkedLegal[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleLegal(item.id)}
                      className={`flex w-full items-start gap-4 border p-4 text-left transition-all ${
                        done
                          ? "border-[#115e3c]/40 bg-[#115e3c]/[0.03]"
                          : "border-[#e5ddd2] bg-[#faf7f2]/60 hover:border-[#140f12]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                          done
                            ? "border-[#115e3c] bg-[#115e3c] text-white"
                            : "border-[#b5aba0] bg-white"
                        }`}
                      >
                        {done && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8d6b42]">
                            {item.corridor.replace("_", " ")} · {item.category}
                          </span>
                          <span className="font-mono text-[10px] text-[#7a6f73]">
                            Weight: {item.weight} pts
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#140f12]">{item.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#5c5358]">{item.detail}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* WORKSPACE 04: PRINTABLE BOARDROOM EXPANSION DOSSIER             */}
        {/* ================================================================ */}
        {tab === "dossier" && (
          <div className="mx-auto max-w-4xl">
            <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8d6b42]">
                  Live Generated Executive Memorandum
                </p>
                <p className="text-xs text-[#5c5358]">
                  Updates automatically from your live simulator, FX feed, and legal governance score.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyMemo}
                  className="inline-flex items-center gap-2 border border-[#140f12] bg-white px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#140f12] hover:bg-[#f2ede4]"
                >
                  {copiedMemo ? (
                    <Check className="h-3.5 w-3.5 text-[#115e3c]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedMemo ? "Copied Brief" : "Copy Brief"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 bg-[#140f12] px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f7f4ee] hover:opacity-90"
                >
                  <Printer className="h-3.5 w-3.5 text-[#c8a97e]" />
                  Print / Save PDF Dossier
                </button>
              </div>
            </div>

            {/* Publication-Grade Printable Boardroom Memo */}
            <article className="print-only-full border border-[#d9d0c4] bg-white p-8 shadow-sm sm:p-12">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#140f12] pb-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8d6b42]">
                    Cross-Border Expansion Memorandum · Flyfwd Corridor Engine
                  </p>
                  <h2 className="mt-2 font-serif text-4xl font-medium text-[#140f12]">
                    {brandName || "Portfolio Brand"} — 4-Market Rollout Model
                  </h2>
                  <p className="mt-1 text-xs text-[#5c5358]">
                    {activeCategory.label} (HS {activeCategory.hsCode}) · Origin:{" "}
                    {activeOrigin.label} · Channel: {channel.toUpperCase()}
                  </p>
                </div>
                <div className="text-right font-mono text-[10px] text-[#5c5358]">
                  <p className="font-semibold uppercase text-[#140f12]">FX Basis: USD</p>
                  <p>£{fx.GBP.toFixed(3)} · AED {fx.AED.toFixed(2)}</p>
                  <p>SAR {fx.SAR.toFixed(2)} · RM {fx.MYR.toFixed(2)}</p>
                </div>
              </div>

              {/* Top Executive KPI Band */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-b border-[#e5ddd2] pb-6 sm:grid-cols-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7a6f73]">
                    Priority Launch Hub
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium text-[#140f12]">
                    {bestCorridor.corridor.city}
                  </p>
                  <p className="font-mono text-[11px] font-semibold text-[#115e3c]">
                    {bestCorridor.contributionMarginPct.toFixed(1)}% Net Margin
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7a6f73]">
                    Combined Year-1 Net
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium text-[#140f12]">
                    ${Math.round(Math.max(0, totalFourMarketAnnualProfit)).toLocaleString("en-US")}
                  </p>
                  <p className="font-mono text-[11px] text-[#5c5358]">4 corridors · ramped</p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7a6f73]">
                    UK DCTS Tariff Relief
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium text-[#115e3c]">
                    ${Math.round(londonResult.annualizedDctsSavingsUsd).toLocaleString("en-US")}
                  </p>
                  <p className="font-mono text-[11px] text-[#5c5358]">Annualized duty saved</p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7a6f73]">
                    Legal Diligence Score
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium text-[#140f12]">
                    {governanceScore}%
                  </p>
                  <p className="font-mono text-[11px] text-[#8d6b42]">Tariff · VAT · IP</p>
                </div>
              </div>

              {/* Full 4-City Financial Table */}
              <div className="mt-6">
                <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#140f12]">
                  1. Corridor Unit-Economics Comparison (USD Equivalent)
                </h3>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#140f12] font-mono text-[10px] uppercase tracking-[0.12em] text-[#5c5358]">
                        <th className="py-2.5 pr-3">Corridor</th>
                        <th className="px-2 py-2.5">Rec. Local Retail</th>
                        <th className="px-2 py-2.5">Landed</th>
                        <th className="px-2 py-2.5">Duty</th>
                        <th className="px-2 py-2.5">VAT/LVG</th>
                        <th className="px-2 py-2.5">Net / Unit</th>
                        <th className="pl-2 py-2.5 text-right">Margin %</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ece5db] font-mono">
                      {results.map((r) => (
                        <tr key={r.corridor.id}>
                          <td className="py-3 pr-3 font-sans font-semibold text-[#140f12]">
                            {r.corridor.city} ({r.corridor.airportCode})
                          </td>
                          <td className="px-2 py-3 text-[#140f12]">
                            {r.corridor.symbol}
                            {r.psychologicalLocalPrice.toLocaleString("en-US")}
                          </td>
                          <td className="px-2 py-3 text-[#5c5358]">
                            ${r.totalLandedCostUsd.toFixed(2)}
                          </td>
                          <td className="px-2 py-3 text-[#115e3c]">{r.effectiveDutyPct}%</td>
                          <td className="px-2 py-3 text-[#5c5358]">{r.corridor.vatPct}%</td>
                          <td className="px-2 py-3 font-semibold text-[#140f12]">
                            ${r.contributionProfitUsd.toFixed(2)}
                          </td>
                          <td className="pl-2 py-3 text-right font-semibold text-[#115e3c]">
                            {r.contributionMarginPct.toFixed(1)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Positioning & Legal Summary */}
              <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#e5ddd2] pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#140f12]">
                    2. Competitive Positioning Assessment
                  </h3>
                  <p className={`mt-2 font-mono text-[10px] font-semibold ${positioningDiagnosis.color}`}>
                    {positioningDiagnosis.badge}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4a4247]">
                    {positioningDiagnosis.copy}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#140f12]">
                    3. Immediate Regulatory Next Steps
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#4a4247]">
                    {LEGAL_CHECKLIST.filter((i) => !checkedLegal[i.id])
                      .slice(0, 3)
                      .map((item) => (
                        <li key={item.id} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8d6b42]" />
                          <span>{item.title}</span>
                        </li>
                      ))}
                    {LEGAL_CHECKLIST.every((i) => checkedLegal[i.id]) && (
                      <li className="text-[#115e3c]">
                        All 8 cross-border legal, customs, and IP milestones marked complete.
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              {/* Dossier Footer */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5ddd2] pt-5 text-[11px] text-[#6d6266]">
                <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-[0.14em]">
                  <Layers className="h-3.5 w-3.5 text-[#8d6b42]" />
                  Atelier Corridor OS · London · Dubai · Riyadh · Kuala Lumpur
                </span>
                <a
                  href="https://www.linkedin.com/in/romannadada"
                  target="_blank"
                  rel="noreferrer"
                  className="no-print inline-flex items-center gap-1.5 font-medium text-[#140f12] underline underline-offset-4"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  Share with Romanna Dada / Flyfwd Ventures
                </a>
              </div>
            </article>
          </div>
        )}
      </main>

      {/* SUBTLE PRODUCT FOOTER */}
      <footer className="no-print mt-10 border-t border-[#e2dad0] bg-white py-6">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 px-4 text-xs text-[#6d6266] sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#140f12]">
            <Globe2 className="h-3.5 w-3.5 text-[#8d6b42]" />
            <span>Atelier Corridor OS · Built for Romanna Dada &amp; Flyfwd Ventures</span>
          </div>
          <p className="font-mono text-[10px] text-[#8c8185]">
            Engineered by Awais Soomro · Live FX + UK DCTS / GCC / ASEAN Unit Economics
          </p>
        </div>
      </footer>
    </div>
  );
}
