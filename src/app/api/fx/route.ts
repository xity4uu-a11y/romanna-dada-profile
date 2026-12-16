import { NextResponse } from "next/server";

export interface FxRatesResponse {
  base: "USD";
  rates: {
    USD: number;
    GBP: number;
    AED: number;
    SAR: number;
    MYR: number;
    PKR: number;
    EUR: number;
  };
  updatedAt: string;
  source: "live" | "reference";
}

// Verified baseline reference rates used strictly if upstream FX API is unreachable
const REFERENCE_RATES: FxRatesResponse["rates"] = {
  USD: 1,
  GBP: 0.785,
  AED: 3.6725,
  SAR: 3.75,
  MYR: 4.44,
  PKR: 278.5,
  EUR: 0.92,
};

let cachedPayload: { data: FxRatesResponse; expiresAt: number } | null = null;

export async function GET() {
  const now = Date.now();
  if (cachedPayload && cachedPayload.expiresAt > now) {
    return NextResponse.json(cachedPayload.data, {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200" },
    });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    clearTimeout(timeout);

    if (res.ok) {
      const json = (await res.json()) as {
        result?: string;
        time_last_update_utc?: string;
        rates?: Record<string, number>;
      };
      const r = json.rates;
      if (
        json.result === "success" &&
        r &&
        Number.isFinite(r.GBP) &&
        Number.isFinite(r.AED) &&
        Number.isFinite(r.SAR) &&
        Number.isFinite(r.MYR) &&
        Number.isFinite(r.PKR)
      ) {
        const data: FxRatesResponse = {
          base: "USD",
          rates: {
            USD: 1,
            GBP: Number(r.GBP.toFixed(4)),
            AED: Number(r.AED.toFixed(4)),
            SAR: Number(r.SAR.toFixed(4)),
            MYR: Number(r.MYR.toFixed(4)),
            PKR: Number(r.PKR.toFixed(2)),
            EUR: Number((r.EUR ?? REFERENCE_RATES.EUR).toFixed(4)),
          },
          updatedAt: json.time_last_update_utc || new Date().toUTCString(),
          source: "live",
        };
        cachedPayload = { data, expiresAt: now + 1000 * 60 * 60 * 4 };
        return NextResponse.json(data, {
          headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200" },
        });
      }
    }
  } catch {
    // Silent fallback to verified reference rates
  }

  const fallback: FxRatesResponse = {
    base: "USD",
    rates: REFERENCE_RATES,
    updatedAt: new Date().toUTCString(),
    source: "reference",
  };
  return NextResponse.json(fallback, {
    headers: { "Cache-Control": "public, s-maxage=900" },
  });
}
