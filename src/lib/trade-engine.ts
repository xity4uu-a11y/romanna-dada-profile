export type CorridorId = "london" | "dubai" | "riyadh" | "kuala_lumpur";
export type OriginId = "pakistan" | "turkey" | "china" | "uk_atelier";
export type ChannelId = "d2c" | "marketplace" | "wholesale";
export type CategoryId =
  | "modest_couture"
  | "heavyweight_streetwear"
  | "tailored_linen"
  | "leather_goods"
  | "fine_jewelry";

export interface FxRates {
  USD: number;
  GBP: number;
  AED: number;
  SAR: number;
  MYR: number;
  PKR: number;
  EUR: number;
}

export interface ProductCategory {
  id: CategoryId;
  label: string;
  shortLabel: string;
  hsCode: string;
  weightKg: number;
  defaultFactoryUsd: number;
  defaultRetailUsd: number;
  packagingUsd: number;
  returnRateMod: number; // multiplier on corridor base return rate
  ukMfnDutyPct: number;
  gccDutyPct: number;
  myDutyPct: number;
  leadTimeWeeks: number;
  craftScore: number; // 0-100 baseline for positioning radar
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "modest_couture",
    label: "Modest Couture & Silk Eveningwear",
    shortLabel: "Modest Couture",
    hsCode: "6204.43",
    weightKg: 0.65,
    defaultFactoryUsd: 42,
    defaultRetailUsd: 245,
    packagingUsd: 6.5,
    returnRateMod: 1.0,
    ukMfnDutyPct: 12,
    gccDutyPct: 5,
    myDutyPct: 10,
    leadTimeWeeks: 5,
    craftScore: 86,
  },
  {
    id: "heavyweight_streetwear",
    label: "Heavyweight Luxury Basics & Knitwear",
    shortLabel: "Heavyweight Apparel",
    hsCode: "6109.10",
    weightKg: 0.55,
    defaultFactoryUsd: 16,
    defaultRetailUsd: 98,
    packagingUsd: 3.2,
    returnRateMod: 0.88,
    ukMfnDutyPct: 12,
    gccDutyPct: 5,
    myDutyPct: 10,
    leadTimeWeeks: 3.5,
    craftScore: 70,
  },
  {
    id: "tailored_linen",
    label: "Tailored Linen & Resort Separates",
    shortLabel: "Tailored Linen",
    hsCode: "6204.69",
    weightKg: 0.5,
    defaultFactoryUsd: 26,
    defaultRetailUsd: 165,
    packagingUsd: 4.5,
    returnRateMod: 0.95,
    ukMfnDutyPct: 12,
    gccDutyPct: 5,
    myDutyPct: 10,
    leadTimeWeeks: 4,
    craftScore: 78,
  },
  {
    id: "leather_goods",
    label: "Artisanal Leather Bags & Accessories",
    shortLabel: "Leather Goods",
    hsCode: "4202.21",
    weightKg: 0.95,
    defaultFactoryUsd: 54,
    defaultRetailUsd: 340,
    packagingUsd: 9.0,
    returnRateMod: 0.65,
    ukMfnDutyPct: 3,
    gccDutyPct: 5,
    myDutyPct: 15,
    leadTimeWeeks: 6,
    craftScore: 91,
  },
  {
    id: "fine_jewelry",
    label: "Demi-Fine Jewelry & Objects",
    shortLabel: "Demi-Fine Jewelry",
    hsCode: "7113.19",
    weightKg: 0.22,
    defaultFactoryUsd: 31,
    defaultRetailUsd: 195,
    packagingUsd: 7.5,
    returnRateMod: 0.55,
    ukMfnDutyPct: 2.5,
    gccDutyPct: 5,
    myDutyPct: 0,
    leadTimeWeeks: 4.5,
    craftScore: 88,
  },
];

export interface OriginProfile {
  id: OriginId;
  label: string;
  hub: string;
  ukDctsEligible: boolean;
  ukDutyNote: string;
  freightMultiplier: Record<CorridorId, number>;
  leadTimeDeltaWeeks: number;
}

export const ORIGINS: OriginProfile[] = [
  {
    id: "pakistan",
    label: "Pakistan (Karachi / Lahore / Sialkot)",
    hub: "KHI / LHE Export Corridor",
    ukDctsEligible: true,
    ukDutyNote: "0% UK Tariff via UK DCTS (Enhanced Preferences) with Form-A / Origin Declaration",
    freightMultiplier: { london: 1.0, dubai: 0.58, riyadh: 0.68, kuala_lumpur: 0.88 },
    leadTimeDeltaWeeks: 0,
  },
  {
    id: "turkey",
    label: "Turkey (Istanbul Atelier Belt)",
    hub: "IST Nearshore Corridor",
    ukDctsEligible: true,
    ukDutyNote: "0% UK Tariff via UK–Turkey Trade Continuity Agreement (EUR.1 / Origin Statement)",
    freightMultiplier: { london: 0.72, dubai: 0.75, riyadh: 0.78, kuala_lumpur: 1.12 },
    leadTimeDeltaWeeks: -0.5,
  },
  {
    id: "china",
    label: "China (Guangzhou / Ningbo OEM)",
    hub: "CAN / NGB Bulk Corridor",
    ukDctsEligible: false,
    ukDutyNote: "Full UK MFN Tariff applies (12% on apparel) — no preferential duty relief",
    freightMultiplier: { london: 1.08, dubai: 0.92, riyadh: 0.98, kuala_lumpur: 0.54 },
    leadTimeDeltaWeeks: 1,
  },
  {
    id: "uk_atelier",
    label: "United Kingdom (London / Leicester Studio)",
    hub: "LHR Domestic Atelier",
    ukDctsEligible: true,
    ukDutyNote: "Domestic UK manufacturing — 0% import duty into London; export duties apply outbound",
    freightMultiplier: { london: 0.25, dubai: 1.05, riyadh: 1.1, kuala_lumpur: 1.25 },
    leadTimeDeltaWeeks: -1.5,
  },
];

export interface CorridorSpec {
  id: CorridorId;
  city: string;
  country: string;
  airportCode: string;
  currency: "GBP" | "AED" | "SAR" | "MYR";
  symbol: string;
  vatPct: number;
  vatLabel: string;
  baseFreightUsdPerKg: number;
  clearanceFeeUsd: number;
  fulfillment3plUsd: number;
  paymentFeePct: number;
  paymentFixedUsd: number;
  baseReturnPct: number;
  marketplaceName: string;
  marketplaceCommissionPct: number;
  wholesaleMultiplier: number; // retail = wholesale * multiplier (so wholesale price = retail / multiplier)
  shippingDays: string;
  cacBenchmarkUsd: number;
  keyRegulatoryTag: string;
  romannaContext: string;
}

export const CORRIDORS: CorridorSpec[] = [
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    airportCode: "LHR",
    currency: "GBP",
    symbol: "£",
    vatPct: 20,
    vatLabel: "20% UK VAT (Tax-Inclusive Retail)",
    baseFreightUsdPerKg: 11.5,
    clearanceFeeUsd: 4.5,
    fulfillment3plUsd: 4.9,
    paymentFeePct: 2.5,
    paymentFixedUsd: 0.26,
    baseReturnPct: 14,
    marketplaceName: "Selfridges / Net-a-Porter",
    marketplaceCommissionPct: 28,
    wholesaleMultiplier: 2.6,
    shippingDays: "3–5 Days Air DDP",
    cacBenchmarkUsd: 38,
    keyRegulatoryTag: "UK DCTS 0% · £135 VAT Rule · 14-Day CRA",
    romannaContext:
      "Home of London Modest Fashion Week & Haute Élan's launch corridor. Strongest luxury pricing power, elevated return discipline required.",
  },
  {
    id: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    airportCode: "DXB",
    currency: "AED",
    symbol: "AED ",
    vatPct: 5,
    vatLabel: "5% UAE VAT + 5% GCC CIF Duty",
    baseFreightUsdPerKg: 8.2,
    clearanceFeeUsd: 3.5,
    fulfillment3plUsd: 4.8,
    paymentFeePct: 2.9,
    paymentFixedUsd: 0.27,
    baseReturnPct: 10,
    marketplaceName: "Ounass / That Concept",
    marketplaceCommissionPct: 26,
    wholesaleMultiplier: 2.5,
    shippingDays: "1–3 Days Air Express",
    cacBenchmarkUsd: 31,
    keyRegulatoryTag: "5% VAT · 5% GCC CIF · AED 375k Reg.",
    romannaContext:
      "Highest net contribution margin in GCC due to 5% VAT and rapid air proximity to South Asia. Ideal first international flagship hub.",
  },
  {
    id: "riyadh",
    city: "Riyadh",
    country: "Saudi Arabia",
    airportCode: "RUH",
    currency: "SAR",
    symbol: "SAR ",
    vatPct: 15,
    vatLabel: "15% KSA VAT (ZATCA) + Customs",
    baseFreightUsdPerKg: 9.0,
    clearanceFeeUsd: 4.8,
    fulfillment3plUsd: 5.8,
    paymentFeePct: 4.2, // reflects Mada + Tabby/Tamara BNPL blend
    paymentFixedUsd: 0.3,
    baseReturnPct: 12,
    marketplaceName: "Ounass KSA / Boutiques",
    marketplaceCommissionPct: 26,
    wholesaleMultiplier: 2.5,
    shippingDays: "2–4 Days Air + ZATCA",
    cacBenchmarkUsd: 34,
    keyRegulatoryTag: "15% ZATCA VAT · SASO Arabic Label · BNPL",
    romannaContext:
      "Fastest-expanding luxury modest consumer base in MENA. Tabby/Tamara BNPL lifts conversion 25–35% when priced into payment fees.",
  },
  {
    id: "kuala_lumpur",
    city: "Kuala Lumpur",
    country: "Malaysia",
    airportCode: "KUL",
    currency: "MYR",
    symbol: "RM ",
    vatPct: 10,
    vatLabel: "10% Malaysia LVG / Sales Tax",
    baseFreightUsdPerKg: 9.8,
    clearanceFeeUsd: 3.2,
    fulfillment3plUsd: 3.9,
    paymentFeePct: 2.8,
    paymentFixedUsd: 0.2,
    baseReturnPct: 8,
    marketplaceName: "HIJUP / Zalora SEA",
    marketplaceCommissionPct: 24,
    wholesaleMultiplier: 2.4,
    shippingDays: "3–5 Days Air SEA",
    cacBenchmarkUsd: 22,
    keyRegulatoryTag: "10% RMCD LVG Tax · ASEAN Gateway",
    romannaContext:
      "Haute Élan's 2018 strategic exit corridor (HIJUP & Malaysian Royal coalition). Lowest customer acquisition cost and return rates across all four markets.",
  },
];

export interface SimulationInputs {
  brandName: string;
  categoryId: CategoryId;
  originId: OriginId;
  channel: ChannelId;
  factoryCostUsd: number;
  retailPriceUsd: number;
  monthlyUnits: number;
  hasOriginCert: boolean; // UK DCTS / Form-A / EUR.1
  includeCac: boolean;
}

export interface CorridorResult {
  corridor: CorridorSpec;
  localCurrencyPrice: number;
  psychologicalLocalPrice: number;
  grossRetailUsd: number;
  netExVatRevenueUsd: number;
  vatDeductionUsd: number;
  effectiveDutyPct: number;
  dutyUsd: number;
  dctsSavingsPerUnitUsd: number;
  freightUsd: number;
  packagingUsd: number;
  fulfillmentAndPaymentUsd: number;
  channelCommissionUsd: number;
  returnsReserveUsd: number;
  cacUsd: number;
  totalLandedCostUsd: number; // factory + packaging + freight + duty
  contributionProfitUsd: number;
  contributionMarginPct: number;
  monthlyRevenueUsd: number;
  monthlyNetProfitUsd: number;
  annualizedDctsSavingsUsd: number;
  verdict: "OPTIMAL" | "VIABLE" | "THIN MARGIN";
}

function roundPsychologicalPrice(amount: number, currency: CorridorSpec["currency"]): number {
  if (currency === "GBP") {
    return Math.max(25, Math.round(amount / 5) * 5);
  }
  if (currency === "AED" || currency === "SAR") {
    return Math.max(90, Math.round(amount / 10) * 10);
  }
  return Math.max(100, Math.round(amount / 10) * 10);
}

export function simulateCorridor(
  inputs: SimulationInputs,
  corridor: CorridorSpec,
  fx: FxRates
): CorridorResult {
  const category =
    PRODUCT_CATEGORIES.find((c) => c.id === inputs.categoryId) ?? PRODUCT_CATEGORIES[0];
  const origin = ORIGINS.find((o) => o.id === inputs.originId) ?? ORIGINS[0];

  const rate = fx[corridor.currency] || 1;
  const localCurrencyPrice = inputs.retailPriceUsd * rate;
  const psychologicalLocalPrice = roundPsychologicalPrice(localCurrencyPrice, corridor.currency);

  // Wholesale channel receives wholesale sell-in price (retail / multiplier), zero consumer VAT/returns/CAC
  if (inputs.channel === "wholesale") {
    const wholesaleSellUsd = inputs.retailPriceUsd / corridor.wholesaleMultiplier;
    const freightUsd =
      origin.id === "uk_atelier" && corridor.id === "london"
        ? 1.6
        : Math.max(2.2, category.weightKg * corridor.baseFreightUsdPerKg * origin.freightMultiplier[corridor.id] * 0.58);
    const baseDutyPct =
      corridor.id === "london"
        ? category.ukMfnDutyPct
        : corridor.id === "kuala_lumpur"
        ? category.myDutyPct
        : category.gccDutyPct;
    const dutyWaived =
      corridor.id === "london" && origin.ukDctsEligible && inputs.hasOriginCert;
    const effectiveDutyPct = dutyWaived ? 0 : baseDutyPct;
    const cifUsd = inputs.factoryCostUsd + category.packagingUsd + freightUsd;
    const dutyUsd = cifUsd * (effectiveDutyPct / 100);
    const dctsSavingsPerUnitUsd = dutyWaived ? cifUsd * (baseDutyPct / 100) : 0;
    const fulfillmentAndPaymentUsd = 1.8; // bulk carton handling & wire settlement
    const totalLandedCostUsd = inputs.factoryCostUsd + category.packagingUsd + freightUsd + dutyUsd;
    const contributionProfitUsd = wholesaleSellUsd - totalLandedCostUsd - fulfillmentAndPaymentUsd;
    const contributionMarginPct =
      wholesaleSellUsd > 0 ? (contributionProfitUsd / wholesaleSellUsd) * 100 : 0;

    return {
      corridor,
      localCurrencyPrice,
      psychologicalLocalPrice,
      grossRetailUsd: wholesaleSellUsd,
      netExVatRevenueUsd: wholesaleSellUsd,
      vatDeductionUsd: 0,
      effectiveDutyPct,
      dutyUsd,
      dctsSavingsPerUnitUsd,
      freightUsd,
      packagingUsd: category.packagingUsd,
      fulfillmentAndPaymentUsd,
      channelCommissionUsd: 0,
      returnsReserveUsd: 0,
      cacUsd: 0,
      totalLandedCostUsd,
      contributionProfitUsd,
      contributionMarginPct,
      monthlyRevenueUsd: wholesaleSellUsd * inputs.monthlyUnits,
      monthlyNetProfitUsd: contributionProfitUsd * inputs.monthlyUnits,
      annualizedDctsSavingsUsd: dctsSavingsPerUnitUsd * inputs.monthlyUnits * 12,
      verdict:
        contributionMarginPct >= 42
          ? "OPTIMAL"
          : contributionMarginPct >= 26
          ? "VIABLE"
          : "THIN MARGIN",
    };
  }

  // D2C & Curated Marketplace Economics (Tax-Inclusive Retail)
  const grossRetailUsd = inputs.retailPriceUsd;
  const netExVatRevenueUsd = grossRetailUsd / (1 + corridor.vatPct / 100);
  const vatDeductionUsd = grossRetailUsd - netExVatRevenueUsd;

  const freightUsd =
    origin.id === "uk_atelier" && corridor.id === "london"
      ? 2.4
      : Math.max(
          4.2,
          category.weightKg *
            corridor.baseFreightUsdPerKg *
            origin.freightMultiplier[corridor.id] +
            corridor.clearanceFeeUsd
        );

  const baseDutyPct =
    corridor.id === "london"
      ? category.ukMfnDutyPct
      : corridor.id === "kuala_lumpur"
      ? category.myDutyPct
      : category.gccDutyPct;

  const dutyWaived =
    corridor.id === "london" && origin.ukDctsEligible && inputs.hasOriginCert;
  const effectiveDutyPct =
    origin.id === "uk_atelier" && corridor.id === "london"
      ? 0
      : dutyWaived
      ? 0
      : baseDutyPct;

  const cifUsd = inputs.factoryCostUsd + category.packagingUsd + freightUsd;
  const dutyUsd = cifUsd * (effectiveDutyPct / 100);
  const dctsSavingsPerUnitUsd = dutyWaived ? cifUsd * (baseDutyPct / 100) : 0;

  const channelCommissionUsd =
    inputs.channel === "marketplace"
      ? netExVatRevenueUsd * (corridor.marketplaceCommissionPct / 100)
      : 0;

  const paymentFeeUsd =
    inputs.channel === "marketplace"
      ? 0
      : grossRetailUsd * (corridor.paymentFeePct / 100) + corridor.paymentFixedUsd;

  const fulfillmentAndPaymentUsd = corridor.fulfillment3plUsd + paymentFeeUsd;

  const effectiveReturnRate = (corridor.baseReturnPct * category.returnRateMod) / 100;
  // Reverse logistics + restocking + partial value impairment cost per sold unit
  const returnsReserveUsd =
    effectiveReturnRate * (freightUsd * 0.55 + corridor.fulfillment3plUsd + netExVatRevenueUsd * 0.14);

  const cacUsd = inputs.includeCac
    ? inputs.channel === "marketplace"
      ? corridor.cacBenchmarkUsd * 0.35
      : corridor.cacBenchmarkUsd
    : 0;

  const totalLandedCostUsd = inputs.factoryCostUsd + category.packagingUsd + freightUsd + dutyUsd;
  const contributionProfitUsd =
    netExVatRevenueUsd -
    totalLandedCostUsd -
    fulfillmentAndPaymentUsd -
    channelCommissionUsd -
    returnsReserveUsd -
    cacUsd;

  const contributionMarginPct =
    netExVatRevenueUsd > 0 ? (contributionProfitUsd / netExVatRevenueUsd) * 100 : 0;

  return {
    corridor,
    localCurrencyPrice,
    psychologicalLocalPrice,
    grossRetailUsd,
    netExVatRevenueUsd,
    vatDeductionUsd,
    effectiveDutyPct,
    dutyUsd,
    dctsSavingsPerUnitUsd,
    freightUsd,
    packagingUsd: category.packagingUsd,
    fulfillmentAndPaymentUsd,
    channelCommissionUsd,
    returnsReserveUsd,
    cacUsd,
    totalLandedCostUsd,
    contributionProfitUsd,
    contributionMarginPct,
    monthlyRevenueUsd: grossRetailUsd * inputs.monthlyUnits,
    monthlyNetProfitUsd: contributionProfitUsd * inputs.monthlyUnits,
    annualizedDctsSavingsUsd: dctsSavingsPerUnitUsd * inputs.monthlyUnits * 12,
    verdict:
      contributionMarginPct >= 38
        ? "OPTIMAL"
        : contributionMarginPct >= 20
        ? "VIABLE"
        : "THIN MARGIN",
  };
}

export interface CompetitorBenchmark {
  name: string;
  tier: string;
  avgPriceUsd: number; // X axis (0 - 500)
  craftIndex: number; // Y axis (0 - 100)
  note: string;
}

export const COMPETITOR_BENCHMARKS: CompetitorBenchmark[] = [
  { name: "Zara", tier: "Fast High-Street", avgPriceUsd: 78, craftIndex: 38, note: "2-week speed, thin margins on modest lines" },
  { name: "Mango", tier: "Mainstream Modest", avgPriceUsd: 92, craftIndex: 45, note: "Strong GCC presence, seasonal modest capsules" },
  { name: "COS", tier: "Minimalist High-Street", avgPriceUsd: 135, craftIndex: 64, note: "Architectural silhouettes, loyal London base" },
  { name: "Massimo Dutti", tier: "Upper High-Street", avgPriceUsd: 175, craftIndex: 68, note: "Tailored natural fabrics across Europe & GCC" },
  { name: "Reformation / Aje", tier: "Contemporary D2C", avgPriceUsd: 265, craftIndex: 78, note: "Brand-led direct DTC pricing power" },
  { name: "Ounass Luxury", tier: "GCC Luxury Platform", avgPriceUsd: 390, craftIndex: 88, note: "2-hour Dubai delivery, regional luxury benchmark" },
  { name: "Net-a-Porter", tier: "Global Luxury", avgPriceUsd: 465, craftIndex: 94, note: "Global prestige ceiling, 28–30% platform take" },
];

export interface LegalChecklistItem {
  id: string;
  corridor: CorridorId | "global";
  category: "Trade & Tariff" | "Tax & VAT" | "IP & Corporate" | "Consumer Law";
  title: string;
  detail: string;
  weight: number;
}

export const LEGAL_CHECKLIST: LegalChecklistItem[] = [
  {
    id: "uk-dcts",
    corridor: "london",
    category: "Trade & Tariff",
    title: "UK DCTS Origin Declaration (0% Apparel Tariff)",
    detail:
      "For Pakistan-origin apparel entering the UK, attach a compliant Origin Declaration / Form-A under the UK Developing Countries Trading Scheme to cut duty from 12% MFN to 0%.",
    weight: 16,
  },
  {
    id: "uk-vat-135",
    corridor: "london",
    category: "Tax & VAT",
    title: "HMRC £135 Consignment VAT Architecture",
    detail:
      "Orders at or below £135 require seller UK VAT registration and collection at point of sale; above £135, DDP import VAT applies at border clearance.",
    weight: 14,
  },
  {
    id: "uk-cra",
    corridor: "london",
    category: "Consumer Law",
    title: "UK Consumer Rights Act — 14-Day Distance Return Flow",
    detail:
      "Publish a clear 14-day return & refund policy with local UK return-consolidation hub to avoid paying cross-border reverse air freight per parcel.",
    weight: 10,
  },
  {
    id: "uae-cif",
    corridor: "dubai",
    category: "Tax & VAT",
    title: "UAE 5% CIF Customs & FTA VAT Threshold (AED 375k)",
    detail:
      "Verify commercial invoice HS codes for 5% GCC customs clearance and track rolling 12-month UAE supplies against the AED 375,000 mandatory VAT threshold.",
    weight: 12,
  },
  {
    id: "ksa-saso",
    corridor: "riyadh",
    category: "Consumer Law",
    title: "Saudi ZATCA 15% VAT & SASO Arabic Textile Labeling",
    detail:
      "Garments shipped into Riyadh require compliant fiber composition, country of origin, and Arabic care labels alongside ZATCA-compliant e-invoices.",
    weight: 14,
  },
  {
    id: "my-lvg",
    corridor: "kuala_lumpur",
    category: "Tax & VAT",
    title: "Malaysia RMCD 10% Low-Value Goods (LVG) Tax",
    detail:
      "Imported online goods priced at or below RM 500 carry Malaysia's 10% LVG sales tax once annual cross-border sales exceed RM 500,000.",
    weight: 10,
  },
  {
    id: "global-ip",
    corridor: "global",
    category: "IP & Corporate",
    title: "Madrid Protocol / UKIPO Class 25 & 18 Trademark Filing",
    detail:
      "Secure brand wordmark and emblem across UKIPO and Madrid Protocol designations (UAE, KSA, Malaysia) before entering multi-brand luxury retail.",
    weight: 14,
  },
  {
    id: "global-captable",
    corridor: "global",
    category: "IP & Corporate",
    title: "Cross-Border Holding Structure (ADGM / DIFC / UK Ltd)",
    detail:
      "Institutional venture capital and global acquirers require a clean IP-holding parent (UK Ltd, DIFC, or ADGM) with clear intercompany supply agreements.",
    weight: 10,
  },
];
