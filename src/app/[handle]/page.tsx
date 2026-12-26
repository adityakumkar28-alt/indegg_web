import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchPublicShop } from "@/lib/api";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import StorefrontView from "@/components/StorefrontView";

export const revalidate = 30;

interface PageProps {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const decodedHandle = decodeURIComponent(handle);

  // If this is an @handle or direct identifier
  const cleanId = decodedHandle.replace(/^@/, "");
  const data = await fetchPublicShop(cleanId);

  if (!data || !data.shop) {
    return {
      title: "Merchant Shop Not Found | INDEGG",
      description: "The requested merchant shop profile could not be found on INDEGG.",
    };
  }

  const { shop } = data;
  const cleanHandle = (shop.shopId || cleanId).replace(/^@/, "");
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

export default async function HandlePage({ params }: PageProps) {
  const { handle } = await params;
  const decodedHandle = decodeURIComponent(handle);
  const cleanId = decodedHandle.replace(/^@/, "");

  const data = await fetchPublicShop(cleanId);
  if (!data || !data.shop) {
    notFound();
  }

  return <StorefrontView shop={data.shop} posts={data.posts || []} />;
}
