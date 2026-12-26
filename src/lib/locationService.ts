import indianLocationsRaw from "@/data/indian_locations.json";

export interface StateLocation {
  state: string;
  districts: string[];
}

export interface MasterLocationData {
  states: StateLocation[];
}

export const masterLocations: MasterLocationData = indianLocationsRaw as MasterLocationData;

export interface UserLocation {
  city: string;
  state: string;
  lat?: number;
  lng?: number;
  method: "gps" | "manual";
  timestamp: number;
}

export const LOCATION_STORAGE_KEY = "indegg_web_user_location";
export const LOCATION_CHANGED_EVENT = "indegg_location_changed";

// State code abbreviations for clean pill display
export const STATE_CODE_MAP: Record<string, string> = {
  Maharashtra: "MH",
  "Tamil Nadu": "TN",
  Haryana: "HR",
  Telangana: "TS",
  "Andhra Pradesh": "AP",
  Karnataka: "KA",
  "Delhi (NCT)": "DL",
  Delhi: "DL",
  Punjab: "PB",
  Rajasthan: "RJ",
  "Madhya Pradesh": "MP",
  Gujarat: "GJ",
  "West Bengal": "WB",
  Bihar: "BR",
  Chhattisgarh: "CG",
  "Uttar Pradesh": "UP",
  Kerala: "KL",
  Odisha: "OD",
  Assam: "AS",
  Jharkhand: "JH",
  Uttarakhand: "UK",
  "Himachal Pradesh": "HP",
  Goa: "GA",
  "Jammu and Kashmir": "JK",
  "Chandigarh (UT)": "CH",
  "Puducherry (UT)": "PY",
};

// State aliases for flexible reverse geocoder output matching
const STATE_ALIASES: Record<string, string> = {
  delhi: "Delhi (NCT)",
  "nct of delhi": "Delhi (NCT)",
  "national capital territory of delhi": "Delhi (NCT)",
  newdelhi: "Delhi (NCT)",
  chandigarh: "Chandigarh (UT)",
  puducherry: "Puducherry (UT)",
  pondicherry: "Puducherry (UT)",
  "daman and diu": "Daman and Diu (UT)",
  "dadra and nagar haveli": "Dadra and Nagar Haveli (UT)",
  lakshadweep: "Lakshadweep (UT)",
  odisha: "Odisha",
  orissa: "Odisha",
  uttarakhand: "Uttarakhand",
  uttaranchal: "Uttarakhand",
  "jammu and kashmir": "Jammu and Kashmir",
  "jammu & kashmir": "Jammu and Kashmir",
};

// Common city / locality aliases to exact master JSON district names
const CITY_ALIASES: Record<string, string> = {
  bangalore: "Bengaluru (Bangalore) Urban",
  bengaluru: "Bengaluru (Bangalore) Urban",
  gurgaon: "Gurgaon",
  gurugram: "Gurgaon",
  prayagraj: "Allahabad",
  allahabad: "Allahabad",
  barwala: "Panchkula",
  panchkula: "Panchkula",
  kalwa: "Thane",
  mumbai: "Mumbai Suburban",
  bombay: "Mumbai Suburban",
  "navi mumbai": "Thane",
  vashi: "Thane",
  nerul: "Thane",
  airoli: "Thane",
  ghansoli: "Thane",
  belapur: "Thane",
  naupada: "Thane",
  majiwada: "Thane",
  ghodbunder: "Thane",
  "manorama nagar": "Thane",
  mohali: "Sahibzada Ajit Singh Nagar (Mohali)",
  mysore: "Mysuru (Mysore)",
  mysuru: "Mysuru (Mysore)",
  tuticorin: "Thoothukudi (Tuticorin)",
  thoothukudi: "Thoothukudi (Tuticorin)",
  bellary: "Ballari (Bellary)",
  ballari: "Ballari (Bellary)",
  belgaum: "Belagavi (Belgaum)",
  belagavi: "Belagavi (Belgaum)",
  shimoga: "Shivamogga (Shimoga)",
  shivamogga: "Shivamogga (Shimoga)",
  tumkur: "Tumakuru (Tumkur)",
  tumakuru: "Tumakuru (Tumkur)",
  bijapur: "Vijayapura (Bijapur)",
  vijayapura: "Vijayapura (Bijapur)",
  gulbarga: "Kalaburagi (Gulbarga)",
  kalaburagi: "Kalaburagi (Gulbarga)",
  chikmagalur: "Chikkamagaluru (Chikmagalur)",
  chikkamagaluru: "Chikkamagaluru (Chikmagalur)",
};

// Coordinate anchors for high-precision local hub disambiguation
interface HubAnchor {
  city: string;
  state: string;
  lat: number;
  lng: number;
  radiusKm: number;
}

const HUB_ANCHORS: HubAnchor[] = [
  // Thane vs Navi Mumbai vs Mumbai proper
  { city: "Thane", state: "Maharashtra", lat: 19.2183, lng: 72.9781, radiusKm: 18 },
  { city: "Mumbai Suburban", state: "Maharashtra", lat: 19.076, lng: 72.8777, radiusKm: 16 },
  { city: "Pune", state: "Maharashtra", lat: 18.5204, lng: 73.8567, radiusKm: 30 },
  { city: "Nashik", state: "Maharashtra", lat: 19.9975, lng: 73.7898, radiusKm: 25 },
  { city: "Nagpur", state: "Maharashtra", lat: 21.1458, lng: 79.0882, radiusKm: 25 },
  { city: "Kolhapur", state: "Maharashtra", lat: 16.705, lng: 74.2433, radiusKm: 20 },
  { city: "Namakkal", state: "Tamil Nadu", lat: 11.2189, lng: 78.1674, radiusKm: 25 },
  { city: "Panchkula", state: "Haryana", lat: 30.3776, lng: 76.9859, radiusKm: 25 }, // Barwala Hub
  { city: "Hyderabad", state: "Telangana", lat: 17.385, lng: 78.4867, radiusKm: 30 },
  { city: "Ajmer", state: "Rajasthan", lat: 26.4499, lng: 74.6399, radiusKm: 25 },
  { city: "Ludhiana", state: "Punjab", lat: 30.901, lng: 75.8573, radiusKm: 25 },
  { city: "Indore", state: "Madhya Pradesh", lat: 22.7196, lng: 75.8577, radiusKm: 25 },
  { city: "Bengaluru (Bangalore) Urban", state: "Karnataka", lat: 12.9716, lng: 77.5946, radiusKm: 30 },
  { city: "Kolkata", state: "West Bengal", lat: 22.5726, lng: 88.3639, radiusKm: 25 },
];

// Curated 1-tap popular poultry hubs for modal quick-select (all verified exact JSON names)
export interface PopularHubItem {
  city: string;
  state: string;
  displayName: string;
}

export const POPULAR_HUBS: PopularHubItem[] = [
  { city: "Thane", state: "Maharashtra", displayName: "Thane" },
  { city: "Mumbai Suburban", state: "Maharashtra", displayName: "Mumbai" },
  { city: "Pune", state: "Maharashtra", displayName: "Pune" },
  { city: "Nashik", state: "Maharashtra", displayName: "Nashik" },
  { city: "Nagpur", state: "Maharashtra", displayName: "Nagpur" },
  { city: "Kolhapur", state: "Maharashtra", displayName: "Kolhapur" },
  { city: "Namakkal", state: "Tamil Nadu", displayName: "Namakkal" },
  { city: "Panchkula", state: "Haryana", displayName: "Barwala / Panchkula" },
  { city: "Hyderabad", state: "Telangana", displayName: "Hyderabad" },
  { city: "Ajmer", state: "Rajasthan", displayName: "Ajmer" },
  { city: "Ludhiana", state: "Punjab", displayName: "Ludhiana" },
  { city: "Indore", state: "Madhya Pradesh", displayName: "Indore" },
  { city: "Bengaluru (Bangalore) Urban", state: "Karnataka", displayName: "Bengaluru" },
  { city: "Kolkata", state: "West Bengal", displayName: "Kolkata" },
];

/**
 * Returns all state names present in master JSON.
 */
export function getAllMasterStates(): string[] {
  return masterLocations.states.map((s) => s.state).sort((a, b) => a.localeCompare(b));
}

/**
 * Returns all district names for a given state from master JSON.
 */
export function getDistrictsForState(stateName: string): string[] {
  const st = masterLocations.states.find(
    (s) => s.state.toLowerCase() === stateName.trim().toLowerCase()
  );
  if (!st) return [];
  return [...st.districts].sort((a, b) => a.localeCompare(b));
}

export interface FlattenedCity {
  city: string;
  state: string;
}

/**
 * Pre-flattened list of all cities across all states in master JSON for instant search.
 */
let _cachedAllCities: FlattenedCity[] | null = null;
export function getAllMasterCities(): FlattenedCity[] {
  if (_cachedAllCities) return _cachedAllCities;
  const list: FlattenedCity[] = [];
  for (const s of masterLocations.states) {
    for (const d of s.districts) {
      list.push({ city: d, state: s.state });
    }
  }
  _cachedAllCities = list;
  return list;
}

/**
 * Haversine distance in kilometers between two GPS coordinates.
 */
export function getDistanceInKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Matches detected state string to exact State key in master JSON.
 */
export function matchStateToMasterJson(rawState: string): string | null {
  if (!rawState) return null;
  const clean = rawState.trim().toLowerCase();

  // 1. Alias lookup
  if (STATE_ALIASES[clean]) {
    return STATE_ALIASES[clean];
  }

  // 2. Exact match
  for (const s of masterLocations.states) {
    if (s.state.toLowerCase() === clean) {
      return s.state;
    }
  }

  // 3. Normalized comparison (stripping '(UT)', '(NCT)', etc.)
  const strippedClean = clean.replace(/\(ut\)|\(nct\)/g, "").trim();
  for (const s of masterLocations.states) {
    const sClean = s.state.toLowerCase().replace(/\(ut\)|\(nct\)/g, "").trim();
    if (
      sClean === strippedClean ||
      sClean.includes(strippedClean) ||
      strippedClean.includes(sClean)
    ) {
      return s.state;
    }
  }

  return null;
}

/**
 * Resolves candidate names to the exact canonical district string from the master JSON file.
 */
export function matchCityToMasterJson(
  candidateNames: string[],
  matchedState: string | null
): { city: string; state: string } {
  // If state was matched, search within that state's districts first
  const targetState = matchedState || "Maharashtra";
  const stateObj = masterLocations.states.find(
    (s) => s.state.toLowerCase() === targetState.toLowerCase()
  );
  const availableDistricts = stateObj ? stateObj.districts : [];

  for (const cand of candidateNames) {
    if (!cand || typeof cand !== "string") continue;
    const cleanCand = cand.trim().toLowerCase();
    if (!cleanCand) continue;

    // Priority 2: Direct Alias Match
    if (CITY_ALIASES[cleanCand]) {
      const aliasTarget = CITY_ALIASES[cleanCand];
      if (availableDistricts.includes(aliasTarget)) {
        return { city: aliasTarget, state: targetState };
      }
      // If alias belongs to another state (e.g. Bangalore in Karnataka)
      for (const s of masterLocations.states) {
        if (s.districts.includes(aliasTarget)) {
          return { city: aliasTarget, state: s.state };
        }
      }
    }

    // Priority 2: Exact Case-Insensitive Match in State
    for (const d of availableDistricts) {
      if (d.toLowerCase() === cleanCand) {
        return { city: d, state: targetState };
      }
    }

    // Priority 3: Normalized / Substring Match (Strip common suffixes)
    const stripped = cleanCand
      .replace(
        /\b(west|east|north|south|central|city|district|division|suburban|rural|urban|tehsil|taluk|municipal corporation|mcorp)\b/gi,
        ""
      )
      .trim();

    if (stripped.length >= 3) {
      if (CITY_ALIASES[stripped]) {
        const aliasTarget = CITY_ALIASES[stripped];
        if (availableDistricts.includes(aliasTarget)) {
          return { city: aliasTarget, state: targetState };
        }
      }

      for (const d of availableDistricts) {
        const dClean = d
          .toLowerCase()
          .replace(
            /\b(west|east|north|south|central|city|district|division|suburban|rural|urban)\b/gi,
            ""
          )
          .trim();
        if (
          dClean === stripped ||
          d.toLowerCase().includes(stripped) ||
          stripped.includes(dClean)
        ) {
          return { city: d, state: targetState };
        }
      }
    }
  }

  // Cross-state fallback: check candidates against all districts across India
  for (const cand of candidateNames) {
    if (!cand) continue;
    const cleanCand = cand.trim().toLowerCase();
    for (const s of masterLocations.states) {
      for (const d of s.districts) {
        if (d.toLowerCase() === cleanCand) {
          return { city: d, state: s.state };
        }
      }
    }
  }

  // Fallback to first district in the state or Thane
  return {
    city: availableDistricts[0] || "Thane",
    state: targetState,
  };
}

/**
 * Reverse geocodes coordinates via BigDataCloud and snaps strictly to canonical master JSON entry.
 */
export async function reverseGeocodeCoordinates(
  lat: number,
  lng: number
): Promise<{ city: string; state: string }> {
  // Priority 1: High-precision coordinate anchor check for closely situated hubs (Thane vs Mumbai)
  for (const anchor of HUB_ANCHORS) {
    const dist = getDistanceInKm(lat, lng, anchor.lat, anchor.lng);
    if (dist <= anchor.radiusKm) {
      const stateObj = masterLocations.states.find((s) => s.state === anchor.state);
      if (stateObj && stateObj.districts.includes(anchor.city)) {
        return { city: anchor.city, state: anchor.state };
      }
    }
  }

  // Query BigDataCloud Free Client Geocoding API
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const rawState = (data.principalSubdivision || "").toString().trim();
      const rawCity = (data.city || "").toString().trim();
      const rawLocality = (data.locality || "").toString().trim();

      const matchedState = matchStateToMasterJson(rawState);

      // Collect candidates in order of specificity
      const candidates: string[] = [];
      if (rawLocality) candidates.push(rawLocality);
      if (rawCity) candidates.push(rawCity);

      if (data.localityInfo && Array.isArray(data.localityInfo.administrative)) {
        const sortedAdmin = [...data.localityInfo.administrative].sort(
          (a, b) => (b.order || 0) - (a.order || 0)
        );
        for (const item of sortedAdmin) {
          if (item && item.name && typeof item.name === "string") {
            candidates.push(item.name);
          }
        }
      }

      const canonicalMatch = matchCityToMasterJson(candidates, matchedState);
      return canonicalMatch;
    }
  } catch (err) {
    // Reverse geocode failed or timed out — fallback to closest anchor
  }

  // Fallback to closest anchor
  let closest = HUB_ANCHORS[0];
  let minDist = Infinity;
  for (const anchor of HUB_ANCHORS) {
    const d = getDistanceInKm(lat, lng, anchor.lat, anchor.lng);
    if (d < minDist) {
      minDist = d;
      closest = anchor;
    }
  }

  return { city: closest.city, state: closest.state };
}

/**
 * Reads stored user location from localStorage (client-side only).
 */
export function getUserLocation(): UserLocation | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LOCATION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.city === "string" && parsed.city.trim().length > 0) {
      return parsed as UserLocation;
    }
  } catch (e) {
    // ignore
  }
  return null;
}

/**
 * Saves user location into localStorage and fires a cross-component notification event.
 */
export function saveUserLocation(location: UserLocation): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(location));
    window.dispatchEvent(
      new CustomEvent(LOCATION_CHANGED_EVENT, { detail: location })
    );
  } catch (e) {
    console.error("Failed to save location in localStorage", e);
  }
}

/**
 * Clears stored user location.
 */
export function clearUserLocation(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(LOCATION_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(LOCATION_CHANGED_EVENT, { detail: null }));
  } catch (e) {
    // ignore
  }
}

/**
 * Queries GPS high accuracy location and resolves to exact canonical city from master JSON.
 */
export async function resolveLocationFromGps(): Promise<UserLocation> {
  if (typeof window === "undefined" || !navigator.geolocation) {
    throw new Error("Geolocation is not supported by your browser");
  }

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          const { city, state } = await reverseGeocodeCoordinates(lat, lng);

          const userLoc: UserLocation = {
            city,
            state,
            lat,
            lng,
            method: "gps",
            timestamp: Date.now(),
          };

          saveUserLocation(userLoc);
          resolve(userLoc);
        } catch (err) {
          reject(err);
        }
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  });
}

/**
 * Formats city and state code for header pill display (e.g. "Thane, MH" or "Namakkal, TN").
 */
export function formatLocationPill(loc: UserLocation | null): string {
  if (!loc || !loc.city) return "Select City";
  const stCode = STATE_CODE_MAP[loc.state] || loc.state;
  return stCode ? `${loc.city}, ${stCode}` : loc.city;
}
