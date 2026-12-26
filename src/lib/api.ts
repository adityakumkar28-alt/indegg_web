import {
  EggRateCity,
  ComputedRateCity,
  RatesResponse,
  Merchant,
  PublicShopResponse,
  RateHighlightItem,
  BannerSlide,
  MarketAnalysisData,
} from "./types";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://egg-rate-backend.onrender.com";

export async function fetchRates(): Promise<RatesResponse> {
  try {
    const res = await fetch(`${API_BASE}/api/rates`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch rates: ${res.statusText}`);
    }
    return await res.json();
  } catch (err) {
    console.error("Error fetching rates:", err);
    return { success: false, date: "", data: [] };
  }
}

export async function fetchMerchants(): Promise<{ success: boolean; data: Merchant[] }> {
  try {
    const res = await fetch(`${API_BASE}/api/merchants/public`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch merchants: ${res.statusText}`);
    }
    return await res.json();
  } catch (err) {
    console.error("Error fetching merchants:", err);
    return { success: false, data: [] };
  }
}

/**
 * Server-side active sponsorship banners fetcher with strict city matching.
 * Zero cross-city leakage: only returns banners strictly belonging to the specified district.
 */
export async function fetchActiveBanners(district: string = "Thane"): Promise<BannerSlide[]> {
  try {
    const slides: BannerSlide[] = [];
    const encodedDistrict = encodeURIComponent(district.trim());
    const res = await fetch(`${API_BASE}/api/sponsorship/active/${encodedDistrict}`, {
      next: { revalidate: 60 },
    });

    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        const target = district.trim().toLowerCase();

        for (const ad of json.data) {
          const adDistrict = (ad.district || "").toString().trim().toLowerCase();
          const shop = ad.merchantId || {};
          const shopCity = (shop.city || "").toString().trim().toLowerCase();
          const shopDistrict = (shop.district || "").toString().trim().toLowerCase();

          // STRICT CITY/DISTRICT MATCH: Prevent cross-city banner leakage
          if (adDistrict !== target && shopCity !== target && shopDistrict !== target) {
            continue;
          }

          const uBanner = (ad.universalBannerUrl || "").toString().trim();
          const sBanner = (shop.shopBanner || "").toString().trim();
          const lBanner = (shop.locationBanner || "").toString().trim();
          const bgUrl = uBanner || sBanner || lBanner;

          if (bgUrl) {
            slides.push({
              id: ad._id,
              imageUrl: bgUrl,
              title: shop.shopName || "Verified Poultry Partner",
              subtitle:
                [shop.district || shop.city, shop.state].filter(Boolean).join(", ") || district,
              shopId: shop.shopId || "",
              isSponsored: true,
              badge: "SPONSORED",
              district: shop.district || district,
              state: shop.state,
            });
          }
        }
      }
    }

    // Zero cross-city leakage: if no local banners exist, return empty array
    // AdBannerSlider will render the local INDEGG Local Sponsorship Card.
    return slides;
  } catch (err) {
    console.error("Error fetching banners:", err);
    return [];
  }
}

/**
 * Client-side active sponsorship banners fetcher with strict city matching.
 */
export async function fetchClientBanners(city: string): Promise<BannerSlide[]> {
  try {
    const cleanCity = (city || "").trim();
    if (!cleanCity) return [];

    const encoded = encodeURIComponent(cleanCity);
    const res = await fetch(`${API_BASE}/api/sponsorship/active/${encoded}`, {
      cache: "no-store",
    });

    if (!res.ok) return [];
    const json = await res.json();
    if (!json.success || !Array.isArray(json.data)) return [];

    const slides: BannerSlide[] = [];
    const target = cleanCity.toLowerCase();

    for (const ad of json.data) {
      const adDistrict = (ad.district || "").toString().trim().toLowerCase();
      const shop = ad.merchantId || {};
      const shopCity = (shop.city || "").toString().trim().toLowerCase();
      const shopDistrict = (shop.district || "").toString().trim().toLowerCase();

      // Strict city match check
      if (adDistrict !== target && shopCity !== target && shopDistrict !== target) {
        continue;
      }

      const uBanner = (ad.universalBannerUrl || "").toString().trim();
      const sBanner = (shop.shopBanner || "").toString().trim();
      const lBanner = (shop.locationBanner || "").toString().trim();
      const bgUrl = uBanner || sBanner || lBanner;

      if (bgUrl) {
        slides.push({
          id: ad._id,
          imageUrl: bgUrl,
          title: shop.shopName || "Verified Poultry Partner",
          subtitle:
            [shop.district || shop.city, shop.state].filter(Boolean).join(", ") || cleanCity,
          shopId: shop.shopId || "",
          isSponsored: true,
          badge: "SPONSORED",
          district: shop.district || cleanCity,
          state: shop.state,
        });
      }
    }

    return slides;
  } catch (err) {
    console.error("Error fetching client banners:", err);
    return [];
  }
}

export async function fetchPublicShop(
  identifier: string
): Promise<PublicShopResponse | null> {
  try {
    const cleanId = encodeURIComponent(identifier.replace(/^@/, ""));
    const res = await fetch(`${API_BASE}/api/public/shop/${cleanId}`, {
      next: { revalidate: 30 },
    });
    if (!res.ok) {
      return null;
    }
    return await res.json();
  } catch (err) {
    console.error(`Error fetching public shop ${identifier}:`, err);
    return null;
  }
}

export function computeRateStats(cities: EggRateCity[]) {
  const computedList: ComputedRateCity[] = [];
  const stateSet = new Set<string>();

  for (const c of cities) {
    if (c.state) stateSet.add(c.state);

    const dataObj = c.data || {};
    const positiveDays = Object.keys(dataObj)
      .filter((k) => k.startsWith("day_"))
      .map((k) => parseInt(k.replace("day_", ""), 10))
      .filter((n) => !isNaN(n))
      .sort((a, b) => b - a);

    const latestDay = positiveDays.length > 0 ? positiveDays[0] : 1;
    const todayRate = Number(dataObj[`day_${latestDay}`]) || 0;
    const yesterdayRate =
      positiveDays.length > 1 ? Number(dataObj[`day_${positiveDays[1]}`]) || todayRate : todayRate;
    const delta = todayRate - yesterdayRate;

    computedList.push({
      ...c,
      latestDay,
      todayRate,
      yesterdayRate,
      delta,
      trayRate: Math.round(todayRate * 0.3 * 100) / 100,
      pieceRate: Math.round((todayRate / 100) * 100) / 100,
    });
  }

  // Sort cities descending by rate
  computedList.sort((a, b) => b.todayRate - a.todayRate);

  const states = Array.from(stateSet).sort((a, b) => a.localeCompare(b));

  // Compute market analytics
  const ratesWithData = computedList.filter((c) => c.todayRate > 0);
  const totalCities = ratesWithData.length;
  const sumRate = ratesWithData.reduce((acc, c) => acc + c.todayRate, 0);
  const averageRate = totalCities > 0 ? Math.round((sumRate / totalCities) * 100) / 100 : 0;

  const highestCity = ratesWithData.length > 0 ? ratesWithData[0] : null;
  const lowestCity = ratesWithData.length > 0 ? ratesWithData[ratesWithData.length - 1] : null;
  const priceSpread = highestCity && lowestCity ? highestCity.todayRate - lowestCity.todayRate : 0;

  let trendUp = 0;
  let trendDown = 0;
  let trendSame = 0;

  for (const c of ratesWithData) {
    if (c.delta > 0) trendUp++;
    else if (c.delta < 0) trendDown++;
    else trendSame++;
  }

  const upPct = totalCities > 0 ? Math.round((trendUp / totalCities) * 100) : 0;
  const downPct = totalCities > 0 ? Math.round((trendDown / totalCities) * 100) : 0;
  const samePct = totalCities > 0 ? Math.round((trendSame / totalCities) * 100) : 0;

  const analysis: MarketAnalysisData = {
    totalCities,
    averageRate,
    lowestCity,
    highestCity,
    priceSpread,
    trendUp,
    trendDown,
    trendSame,
    upPct,
    downPct,
    samePct,
  };

  return { computedList, states, analysis };
}

export function parseHighlightJson(raw?: string): RateHighlightItem[] {
  if (!raw || typeof raw !== "string" || !raw.trim()) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map((item: any) => ({
        title: item.title || item.name || "Item",
        value: item.value || item.rate || item.stock || "",
        isDefault: !!item.isDefault,
      }));
    }
  } catch (e) {
    // If it's a plain string, return single item
    return [{ title: "Rate", value: raw.trim(), isDefault: true }];
  }
  return [];
}
