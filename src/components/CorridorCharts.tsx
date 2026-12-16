"use client";

import React, { useState } from "react";
import {
  COMPETITOR_BENCHMARKS,
  type CorridorId,
  type CorridorResult,
} from "@/lib/trade-engine";

export function UnitWaterfallChart({
  result,
  channel,
}: {
  result: CorridorResult;
  channel: "d2c" | "marketplace" | "wholesale";
}) {
  const base = Math.max(1, result.grossRetailUsd);

  const bars = [
    {
      label: channel === "wholesale" ? "Wholesale Sell-In" : "Gross Retail",
      amount: result.grossRetailUsd,
      pct: 100,
      tone: "bg-[#140f12]",
      text: "text-[#140f12]",
      prefix: "",
    },
    ...(result.vatDeductionUsd > 0.01
      ? [
          {
            label: `${result.corridor.vatPct}% VAT / LVG`,
            amount: result.vatDeductionUsd,
            pct: (result.vatDeductionUsd / base) * 100,
            tone: "bg-[#8d6b42]",
            text: "text-[#7a5a35]",
            prefix: "−",
          },
        ]
      : []),
    {
      label: "Factory + Packaging",
      amount: result.totalLandedCostUsd - result.freightUsd - result.dutyUsd,
      pct: ((result.totalLandedCostUsd - result.freightUsd - result.dutyUsd) / base) * 100,
      tone: "bg-[#5c5358]",
      text: "text-[#4a4247]",
      prefix: "−",
    },
    {
      label: "Air Freight + Clearance",
      amount: result.freightUsd,
      pct: (result.freightUsd / base) * 100,
      tone: "bg-[#7f747a]",
      text: "text-[#5c5358]",
      prefix: "−",
    },
    {
      label:
        result.effectiveDutyPct === 0
          ? "Customs Duty (0% DCTS)"
          : `Customs Duty (${result.effectiveDutyPct}%)`,
      amount: result.dutyUsd,
      pct: (result.dutyUsd / base) * 100,
      tone: result.effectiveDutyPct === 0 ? "bg-[#115e3c]" : "bg-[#9f4a3c]",
      text: result.effectiveDutyPct === 0 ? "text-[#115e3c]" : "text-[#8a3a2d]",
      prefix: result.dutyUsd > 0 ? "−" : "",
    },
    ...(result.channelCommissionUsd > 0.01
      ? [
          {
            label: `${result.corridor.marketplaceName} (${result.corridor.marketplaceCommissionPct}%)`,
            amount: result.channelCommissionUsd,
            pct: (result.channelCommissionUsd / base) * 100,
            tone: "bg-[#5c1d2e]",
            text: "text-[#5c1d2e]",
            prefix: "−",
          },
        ]
      : []),
    {
      label: "3PL & Payment / BNPL",
      amount: result.fulfillmentAndPaymentUsd,
      pct: (result.fulfillmentAndPaymentUsd / base) * 100,
      tone: "bg-[#9d9288]",
      text: "text-[#5c5358]",
      prefix: "−",
    },
    ...(result.returnsReserveUsd > 0.01
      ? [
          {
            label: "Returns & Reverse Reserve",
            amount: result.returnsReserveUsd,
            pct: (result.returnsReserveUsd / base) * 100,
            tone: "bg-[#b07d62]",
            text: "text-[#7a4f38]",
            prefix: "−",
          },
        ]
      : []),
    ...(result.cacUsd > 0.01
      ? [
          {
            label: "Paid Acquisition (CAC)",
            amount: result.cacUsd,
            pct: (result.cacUsd / base) * 100,
            tone: "bg-[#705568]",
            text: "text-[#594152]",
            prefix: "−",
          },
        ]
      : []),
    {
      label: "True Net Contribution",
      amount: result.contributionProfitUsd,
      pct: Math.max(0, (result.contributionProfitUsd / base) * 100),
      tone: result.contributionProfitUsd >= 0 ? "bg-[#115e3c]" : "bg-[#991b1b]",
      text: result.contributionProfitUsd >= 0 ? "text-[#115e3c]" : "text-[#991b1b]",
      prefix: result.contributionProfitUsd >= 0 ? "+" : "",
    },
  ];

  return (
    <div className="space-y-3">
      {bars.map((bar) => (
        <div key={bar.label} className="grid grid-cols-12 items-center gap-3 text-xs">
          <div className="col-span-5 truncate font-medium text-[#3c3438] sm:col-span-4">
            {bar.label}
          </div>
          <div className="col-span-4 h-2.5 overflow-hidden bg-[#efeae2] sm:col-span-6">
            <div
              className={`h-full transition-all duration-500 ease-out ${bar.tone}`}
              style={{ width: `${Math.min(100, Math.max(bar.amount === 0 ? 0 : 2, bar.pct))}%` }}
            />
          </div>
          <div
            className={`col-span-3 text-right font-mono text-[11px] font-semibold tabular-nums sm:col-span-2 ${bar.text}`}
          >
            {bar.prefix}${Math.abs(bar.amount).toFixed(2)}
          </div>
        </div>
      ))}
    </div>
  );
}

const CORRIDOR_COLORS: Record<CorridorId, string> = {
  london: "#140f12",
  dubai: "#115e3c",
  riyadh: "#a38559",
  kuala_lumpur: "#5c1d2e",
};

export function TwelveMonthProjectionChart({
  results,
  selectedCorridor,
  onSelectCorridor,
}: {
  results: CorridorResult[];
  selectedCorridor: CorridorId;
  onSelectCorridor: (id: CorridorId) => void;
}) {
  const [hoverMonth, setHoverMonth] = useState<number>(12);

  // Realistic ramp curve (Month 1: 45% of target volume → Month 6: 100% → Month 12: 145% repeat uplift)
  const rampFactors = [0.45, 0.58, 0.72, 0.84, 0.94, 1.0, 1.08, 1.15, 1.22, 1.3, 1.38, 1.45];

  const series = results.map((r) => {
    let cumulative = 0;
    const points = rampFactors.map((factor, idx) => {
      cumulative += r.monthlyNetProfitUsd * factor;
      return { month: idx + 1, value: cumulative };
    });
    return { corridorId: r.corridor.id, city: r.corridor.city, points, finalVal: cumulative };
  });

  const allVals = series.flatMap((s) => s.points.map((p) => p.value));
  const minVal = Math.min(0, ...allVals);
  const maxVal = Math.max(1000, ...allVals);
  const span = Math.max(1, maxVal - minVal);

  const w = 520;
  const h = 190;
  const padL = 12;
  const padR = 14;
  const padT = 16;
  const padB = 22;

  const toX = (month: number) => padL + ((month - 1) / 11) * (w - padL - padR);
  const toY = (val: number) => padT + ((maxVal - val) / span) * (h - padT - padB);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3">
          {series.map((s) => {
            const active = s.corridorId === selectedCorridor;
            return (
              <button
                key={s.corridorId}
                type="button"
                onClick={() => onSelectCorridor(s.corridorId)}
                className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-opacity ${
                  active ? "font-semibold text-[#140f12] opacity-100" : "text-[#7a6f73] opacity-70 hover:opacity-100"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: CORRIDOR_COLORS[s.corridorId] }}
                />
                <span>{s.city}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a6f73]">
          Month {hoverMonth} Cumulative Net
        </span>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="h-48 w-full overflow-visible">
        {/* Horizontal gridlines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padT + t * (h - padT - padB);
          return (
            <line
              key={t}
              x1={padL}
              y1={y}
              x2={w - padR}
              y2={y}
              stroke="#e5ddd2"
              strokeWidth="0.8"
              strokeDasharray="2 3"
            />
          );
        })}

        {/* Zero baseline */}
        {minVal < 0 && (
          <line
            x1={padL}
            y1={toY(0)}
            x2={w - padR}
            y2={toY(0)}
            stroke="#991b1b"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        )}

        {/* Active Hover Vertical Marker */}
        <line
          x1={toX(hoverMonth)}
          y1={padT}
          x2={toX(hoverMonth)}
          y2={h - padB}
          stroke="#a38559"
          strokeWidth="1"
          strokeDasharray="2 2"
        />

        {/* Lines */}
        {series.map((s) => {
          const d = s.points
            .map((p, i) => `${i === 0 ? "M" : "L"} ${toX(p.month).toFixed(1)} ${toY(p.value).toFixed(1)}`)
            .join(" ");
          const active = s.corridorId === selectedCorridor;
          const pt = s.points[hoverMonth - 1];
          return (
            <g key={s.corridorId}>
              <path
                d={d}
                fill="none"
                stroke={CORRIDOR_COLORS[s.corridorId]}
                strokeWidth={active ? 2.6 : 1.35}
                strokeOpacity={active ? 1 : 0.45}
              />
              <circle
                cx={toX(pt.month)}
                cy={toY(pt.value)}
                r={active ? 4.2 : 2.5}
                fill={CORRIDOR_COLORS[s.corridorId]}
                stroke="#f7f4ee"
                strokeWidth="1.5"
              />
            </g>
          );
        })}

        {/* Month Labels & Invisible Interactive Columns */}
        {rampFactors.map((_, idx) => {
          const m = idx + 1;
          return (
            <g key={m}>
              {(m === 1 || m === 3 || m === 6 || m === 9 || m === 12) && (
                <text
                  x={toX(m)}
                  y={h - 4}
                  textAnchor="middle"
                  className="fill-[#7a6f73] font-mono text-[9px]"
                >
                  M{m}
                </text>
              )}
              <rect
                x={toX(m) - 18}
                y={padT}
                width={36}
                height={h - padT - padB}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoverMonth(m)}
                onClick={() => setHoverMonth(m)}
              />
            </g>
          );
        })}
      </svg>

      {/* Live Month Snapshot Row */}
      <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#e5ddd2] pt-3 sm:grid-cols-4">
        {series.map((s) => {
          const val = s.points[hoverMonth - 1]?.value ?? 0;
          const active = s.corridorId === selectedCorridor;
          return (
            <button
              key={s.corridorId}
              type="button"
              onClick={() => onSelectCorridor(s.corridorId)}
              className={`border px-2.5 py-2 text-left transition-colors ${
                active ? "border-[#140f12] bg-[#f7f4ee]" : "border-transparent hover:border-[#e5ddd2]"
              }`}
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#7a6f73]">
                {s.city} · M{hoverMonth}
              </p>
              <p
                className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${
                  val >= 0 ? "text-[#140f12]" : "text-[#991b1b]"
                }`}
              >
                {val >= 0 ? "" : "−"}${Math.round(Math.abs(val)).toLocaleString("en-US")}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PositioningScatterPlot({
  brandName,
  retailPriceUsd,
  craftIndex,
}: {
  brandName: string;
  retailPriceUsd: number;
  craftIndex: number;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const w = 580;
  const h = 340;
  const padL = 46;
  const padR = 26;
  const padT = 24;
  const padB = 42;

  const clampPrice = Math.min(500, Math.max(40, retailPriceUsd));
  const clampCraft = Math.min(98, Math.max(20, craftIndex));

  const toX = (price: number) => padL + ((price - 40) / (500 - 40)) * (w - padL - padR);
  const toY = (craft: number) => padT + ((100 - craft) / (100 - 20)) * (h - padT - padB);

  const brandX = toX(clampPrice);
  const brandY = toY(clampCraft);

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible">
        {/* Sweet-Spot White Space Highlight (Contemporary Modest Luxury) */}
        <rect
          x={toX(140)}
          y={toY(92)}
          width={toX(340) - toX(140)}
          height={toY(66) - toY(92)}
          fill="rgba(163,133,89,0.09)"
          stroke="rgba(163,133,89,0.45)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <text
          x={toX(240)}
          y={toY(92) - 8}
          textAnchor="middle"
          className="fill-[#8d6b42] font-mono text-[8.5px] font-medium uppercase tracking-widest"
        >
          HIGH-MARGIN MODEST LUXURY WHITE SPACE
        </text>

        {/* Gridlines */}
        {[100, 200, 300, 400, 500].map((p) => (
          <g key={p}>
            <line
              x1={toX(p)}
              y1={padT}
              x2={toX(p)}
              y2={h - padB}
              stroke="#e5ddd2"
              strokeWidth="0.8"
            />
            <text
              x={toX(p)}
              y={h - padB + 16}
              textAnchor="middle"
              className="fill-[#7a6f73] font-mono text-[9px]"
            >
              ${p}
            </text>
          </g>
        ))}
        {[30, 50, 70, 90].map((c) => (
          <g key={c}>
            <line
              x1={padL}
              y1={toY(c)}
              x2={w - padR}
              y2={toY(c)}
              stroke="#e5ddd2"
              strokeWidth="0.8"
            />
            <text
              x={padL - 8}
              y={toY(c) + 3}
              textAnchor="end"
              className="fill-[#7a6f73] font-mono text-[9px]"
            >
              {c}
            </text>
          </g>
        ))}

        {/* Axis Titles */}
        <text
          x={w / 2}
          y={h - 6}
          textAnchor="middle"
          className="fill-[#4a4247] font-mono text-[9.5px] uppercase tracking-widest"
        >
          Retail Price Architecture (USD Equivalent) →
        </text>
        <text
          x={14}
          y={h / 2}
          textAnchor="middle"
          transform={`rotate(-90 14 ${h / 2})`}
          className="fill-[#4a4247] font-mono text-[9.5px] uppercase tracking-widest"
        >
          Craft &amp; Brand Equity Index →
        </text>

        {/* Competitor Dots */}
        {COMPETITOR_BENCHMARKS.map((comp) => {
          const cx = toX(comp.avgPriceUsd);
          const cy = toY(comp.craftIndex);
          const active = hovered === comp.name;
          const placeBelow =
            comp.name === "Reformation / Aje" || comp.name === "Zara" || comp.name === "Massimo Dutti";
          const nearRightEdge = comp.avgPriceUsd >= 430;
          return (
            <g
              key={comp.name}
              className="cursor-pointer"
              onMouseEnter={() => setHovered(comp.name)}
              onMouseLeave={() => setHovered(null)}
            >
              <circle
                cx={cx}
                cy={cy}
                r={active ? 6.5 : 4.5}
                fill={active ? "#5c1d2e" : "#7c7075"}
                stroke="#f7f4ee"
                strokeWidth="1.5"
              />
              <text
                x={nearRightEdge ? cx - 6 : cx}
                y={placeBelow ? cy + 16 : cy - 9}
                textAnchor={nearRightEdge ? "end" : "middle"}
                className={`font-sans text-[10px] ${
                  active ? "fill-[#140f12] font-semibold" : "fill-[#5c5358]"
                }`}
              >
                {comp.name}
              </text>
            </g>
          );
        })}

        {/* Live User Brand Node */}
        {(() => {
          const labelText = `${(brandName || "YOUR BRAND").toUpperCase()} ($${retailPriceUsd})`;
          const pillW = Math.max(108, labelText.length * 6.4 + 16);
          const clampedPillX = Math.min(w - padR - pillW / 2, Math.max(padL + pillW / 2, brandX));
          const placeLabelAbove = brandY > 74;
          const pillY = placeLabelAbove ? brandY - 27 : brandY + 13;
          return (
            <g>
              <circle cx={brandX} cy={brandY} r={14} fill="rgba(17,94,60,0.16)" />
              <circle
                cx={brandX}
                cy={brandY}
                r={7}
                fill="#115e3c"
                stroke="#f7f4ee"
                strokeWidth="2.5"
              />
              <rect
                x={clampedPillX - pillW / 2}
                y={pillY}
                width={pillW}
                height={18}
                rx={2}
                fill="#115e3c"
              />
              <text
                x={clampedPillX}
                y={pillY + 12}
                textAnchor="middle"
                className="fill-[#f7f4ee] font-mono text-[9px] font-semibold uppercase tracking-wider"
              >
                {labelText}
              </text>
            </g>
          );
        })()}
      </svg>

      {hovered && (
        <div className="mt-2 border border-[#e5ddd2] bg-[#f7f4ee] px-4 py-2.5 text-xs text-[#3c3438]">
          {(() => {
            const c = COMPETITOR_BENCHMARKS.find((b) => b.name === hovered);
            return c ? (
              <span>
                <strong className="text-[#140f12]">{c.name}</strong> ({c.tier} · ~${c.avgPriceUsd}
                ): {c.note}
              </span>
            ) : null;
          })()}
        </div>
      )}
    </div>
  );
}
