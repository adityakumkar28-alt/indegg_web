import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { fetchPublicShop } from "@/lib/api";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import StorefrontView from "@/components/StorefrontView";
import { ArrowLeft, Store } from "lucide-react";

export const revalidate = 30;

interface PageProps {
  params: Promise<{ identifier: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { identifier } = await params;
  const data = await fetchPublicShop(identifier);

  if (!data || !data.shop) {
    return {
      title: "Merchant Shop Not Found | INDEGG",
      description: "The requested merchant shop profile could not be found on INDEGG.",
    };
  }

  const { shop } = data;
  const cleanHandle = (shop.shopId || identifier).replace(/^@/, "");
  const city = (shop.city || shop.district || "").replace("Update District", "").trim();
  const state = (shop.state || "").trim();
  const location = [city, state].filter(Boolean).join(", ") || "India";

  const title = `${shop.shopName} — Verified Poultry Merchant | INDEGG`;
  const description = `View live daily egg rates, stock updates, and connect with ${shop.shopName} (${location}) directly on INDEGG.`;
  const rawOgImage = shop.profilePic || shop.shopBanner;
  const ogImage = rawOgImage ? optimizeCloudinaryUrl(rawOgImage, "og") : "";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://indegg.com/@${cleanHandle}`,
      siteName: "INDEGG",
      locale: "en_IN",
      type: "profile",
      ...(ogImage && {
        images: [
          {
            url: ogImage,
            width: 800,
            height: 600,
            alt: shop.shopName,
          },
        ],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImage && { images: [ogImage] }),
    },
  };
}

export default async function ShopPage({ params }: PageProps) {
  const { identifier } = await params;
  const data = await fetchPublicShop(identifier);

  if (!data || !data.shop) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#F4F6EE] flex items-center justify-center text-[#63772D] mx-auto">
          <Store className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-[#2C3036]">
          Merchant Not Found
        </h1>
        <p className="text-sm text-[#5A5A6D]">
          We couldn&apos;t find an active verified storefront for &quot;{identifier}&quot;. The store handle may have changed or is pending approval.
        </p>
        <div className="pt-2">
          <Link
            href="/merchants"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7C933A] text-white font-semibold text-sm hover:bg-[#63772D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Merchants Directory</span>
          </Link>
        </div>
      </div>
    );
  }

  return <StorefrontView shop={data.shop} posts={data.posts || []} />;
}
