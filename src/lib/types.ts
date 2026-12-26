export interface EggRateCity {
  _id: string;
  state: string;
  city: string;
  data: Record<string, number>;
}

export interface ComputedRateCity extends EggRateCity {
  latestDay: number;
  todayRate: number;
  yesterdayRate: number;
  delta: number;
  trayRate: number;
  pieceRate: number;
}

export interface RatesResponse {
  success: boolean;
  date: string;
  source?: string;
  data: EggRateCity[];
}

export interface OwnerInfo {
  _id?: string;
  name?: string;
  mobile?: string;
}

export interface Merchant {
  _id: string;
  shopId?: string;
  shopName: string;
  city?: string;
  district?: string;
  state?: string;
  shopAddress?: string;
  profilePic?: string;
  shopBanner?: string;
  locationBanner?: string;
  connectionsCount: number;
  todaysRate?: string;
  todaysStock?: string;
  businessRole?: string;
  dailyVolume?: string;
  licenseType?: string;
  createdAt?: string;
  googleMapLink?: string;
  approvalStatus?: string;
  isOnboarded?: boolean;
  ownerName?: string;
  ownerId?: OwnerInfo | string;
}

export interface MerchantPost {
  _id: string;
  merchantId: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  caption?: string;
  isPinned?: boolean;
  createdAt: string;
}

export interface PublicShopResponse {
  success: boolean;
  shop: Merchant;
  posts: MerchantPost[];
  message?: string;
}

export interface RateHighlightItem {
  title: string;
  value: string;
  isDefault?: boolean;
}

export interface SponsorshipAd {
  _id: string;
  district: string;
  slotNumber: number;
  universalBannerUrl?: string;
  merchantId?: Merchant;
  isActive?: boolean;
  amountPaid?: number;
  startDate?: string;
  endDate?: string;
}

export interface BannerSlide {
  id: string;
  imageUrl: string;
  title: string;
  subtitle?: string;
  linkUrl?: string;
  shopId?: string;
  isSponsored?: boolean;
  district?: string;
  state?: string;
  badge?: string;
}

export interface MarketAnalysisData {
  totalCities: number;
  averageRate: number;
  lowestCity: ComputedRateCity | null;
  highestCity: ComputedRateCity | null;
  priceSpread: number;
  trendUp: number;
  trendDown: number;
  trendSame: number;
  upPct: number;
  downPct: number;
  samePct: number;
}
