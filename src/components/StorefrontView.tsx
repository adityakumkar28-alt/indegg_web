"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Merchant, MerchantPost } from "@/lib/types";
import { parseHighlightJson } from "@/lib/api";
import { isCloudinaryUrl, optimizeCloudinaryUrl } from "@/lib/cloudinary";
import VerifiedBadge from "./VerifiedBadge";
import MapPinFill from "./MapPinFill";
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  Share2,
  Copy,
  Check,
  Package,
  TrendingUp,
  Award,
  Pin,
  Play,
  X,
} from "lucide-react";

interface StorefrontViewProps {
  shop: Merchant;
  posts: MerchantPost[];
}

function getInitials(name?: string): string {
  if (!name) return "SH";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

export default function StorefrontView({ shop, posts }: StorefrontViewProps) {
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  const cleanHandle = (shop.shopId || "").replace(/^@/, "").trim();
  const ownerName =
    (shop.ownerName || "").trim() ||
    (typeof shop.ownerId === "object" && shop.ownerId !== null
      ? shop.ownerId.name || "Owner"
      : typeof shop.ownerId === "string" && (shop.ownerId as string).trim().length > 0
      ? shop.ownerId
      : "Owner");

  // Parse story highlight rates & stock
  const ratesList = parseHighlightJson(shop.todaysRate);
  const stockList = parseHighlightJson(shop.todaysStock);

  const defaultRate = ratesList.find((r) => r.isDefault) || ratesList[0];
  const defaultStock = stockList.find((s) => s.isDefault) || stockList[0];

  const city = (shop.city || shop.district || "").replace("Update District", "").trim();
  const state = (shop.state || "").trim();
  const locationShort = [city, state].filter(Boolean).join(", ") || "India";

  // Phone and WhatsApp directly from verified owner login number
  const rawMobile =
    typeof shop.ownerId === "object" ? shop.ownerId?.mobile : "";
  const cleanMobile = (rawMobile || "").replace(/\D/g, "");
  const whatsappUrl = cleanMobile
    ? `https://wa.me/91${cleanMobile}?text=${encodeURIComponent(
        `Hello ${shop.shopName}, I saw your profile on INDEGG and would like to inquire about today's rates.`
      )}`
    : `https://wa.me/?text=${encodeURIComponent(
        `Check out ${shop.shopName} on INDEGG: https://indegg.com/@${cleanHandle}`
      )}`;

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(`@${cleanHandle}`);
      setCopiedHandle(true);
      setTimeout(() => setCopiedHandle(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : `https://indegg.com/@${cleanHandle}`;
    const shareText = `Check out ${shop.shopName} (${locationShort}) — Verified Poultry Merchant on INDEGG! ✅\n\nView live daily rates & connect directly:\n${shareUrl}`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${shop.shopName} | INDEGG`,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // fallback
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // fallback
    }
  };

  return (
    <div className="w-full max-w-[1480px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-8 space-y-6">
      {/* ── APP BAR HEADER (Flat Borderless) ── */}
      <div className="bg-[#F2F4F8] rounded-2xl px-5 py-4 flex items-center justify-between font-google-sans-flex">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/merchants"
            className="p-1 rounded-full text-[#02060C] hover:bg-white transition-colors shrink-0"
            title="Back to Merchants"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold text-[#02060C] truncate leading-tight font-google-sans-flex">
              {shop.shopName}
            </h1>
            <VerifiedBadge size={18} />
          </div>
        </div>

        <button
          onClick={handleShare}
          className="p-2 rounded-full text-[#02060C] hover:bg-white transition-colors shrink-0 cursor-pointer"
          title="Share Profile"
        >
          <Share2 className="w-5 h-5" />
        </button>
      </div>

      {/* ── HERO HEADER WITH THEME GREEN BACKGROUND ── */}
      <div className="w-full bg-[#63772D] rounded-3xl text-white p-6 sm:p-8 flex flex-col items-center">
        {/* Profile Pic with border */}
        <div className="p-1 rounded-full border-2 border-white/60">
          <div className="relative w-24 h-24 rounded-full overflow-hidden bg-white/20 flex items-center justify-center">
            {shop.profilePic ? (
              <Image
                src={optimizeCloudinaryUrl(shop.profilePic, "avatarLg")}
                alt={shop.shopName}
                fill
                className="w-full h-full object-cover"
                sizes="96px"
                priority
                unoptimized={isCloudinaryUrl(shop.profilePic)}
              />
            ) : (
              <span className="font-extrabold text-3xl text-white select-none">
                {getInitials(shop.shopName || ownerName)}
              </span>
            )}
          </div>
        </div>

        {/* Shop Name */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center mt-3.5 leading-tight">
          {shop.shopName}
        </h2>

        {/* Owner Name */}
        <p className="text-base text-white/90 font-bold text-center mt-1">
          By {ownerName}
        </p>

        {/* @handle chip */}
        {cleanHandle && (
          <button
            onClick={handleCopyHandle}
            className="inline-flex items-center gap-1.5 mt-2 px-3.5 py-1 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-extrabold transition cursor-pointer"
            title="Click to copy handle"
          >
            <span>@{cleanHandle}</span>
            {copiedHandle ? (
              <Check className="w-3.5 h-3.5 text-white" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-white" />
            )}
          </button>
        )}

        {/* Location chip */}
        <div className="inline-flex items-center gap-1.5 mt-2 px-3.5 py-1 rounded-full bg-white/15 text-white text-xs font-bold">
          <MapPinFill className="w-3.5 h-3.5 text-white" />
          <span>{locationShort}</span>
        </div>

        {/* Stats Row */}
        <div className="w-full bg-white/10 rounded-2xl py-3.5 px-6 flex justify-around items-center mt-5">
          <div className="text-center">
            <span className="text-2xl font-extrabold text-white block leading-tight">
              {posts.length}
            </span>
            <span className="text-xs font-bold text-white/80">
              Market Updates
            </span>
          </div>

          <div className="h-8 w-px bg-white/20" />

          <div className="text-center">
            <span className="text-2xl font-extrabold text-white block leading-tight">
              {shop.connectionsCount || 0}
            </span>
            <span className="text-xs font-bold text-white/80">
              Business Network
            </span>
          </div>
        </div>
      </div>

      {/* ── BODY CONTENT ── */}
      <div className="space-y-4 font-google-sans-flex">
        {/* Trust Badge */}
        <div className="bg-[#F2F4F8] rounded-2xl p-4 flex items-center gap-3.5">
          <div className="p-2.5 rounded-full bg-[#F4F6EE] text-[#7C933A] shrink-0">
            <VerifiedBadge size={18} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#02060C] leading-tight">
              Verified Egg Trader
            </h4>
            <p className="text-xs font-medium text-[#4B5262] mt-0.5">
              This is a trusted &amp; verified business profile on INDEGG.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          {/* Primary WhatsApp Chat button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-12 rounded-xl bg-[#7C933A] hover:bg-[#63772D] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" />
            <span>WhatsApp Chat</span>
          </a>

          {/* Secondary Action Buttons (Borderless Flat) */}
          <div className="grid grid-cols-2 gap-2.5">
            {cleanMobile ? (
              <a
                href={`tel:${cleanMobile}`}
                className="h-11 rounded-xl bg-[#F2F4F8] hover:bg-[#EAEFF5] text-[#02060C] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#4B5262]" />
                <span>Call for Inquiry</span>
              </a>
            ) : (
              <div className="h-11 rounded-xl bg-[#F2F4F8] text-[#8E95A2] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 select-none">
                <Phone className="w-4 h-4" />
                <span>Call Unavailable</span>
              </div>
            )}

            <button
              onClick={handleShare}
              className="h-11 rounded-xl bg-[#F2F4F8] hover:bg-[#EAEFF5] text-[#02060C] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-[#4B5262]" />
              <span>{copiedLink ? "Link Copied!" : "Share Profile"}</span>
            </button>
          </div>
        </div>

        {/* ── Business Insights Section (2x2 Flat Borderless Grid) ── */}
        <div className="pt-2 space-y-3">
          <h3 className="text-lg sm:text-xl font-bold text-[#02060C]">
            Business Insights &amp; Data
          </h3>

          <div className="grid grid-cols-2 gap-3">
            {/* Today's Rates */}
            <div className="bg-[#F2F4F8] rounded-2xl p-3.5 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white text-[#7C933A] shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-medium text-[#4B5262] block leading-tight">
                  Today&apos;s Rates
                </span>
                <span className="text-base font-bold text-[#02060C] truncate block mt-0.5">
                  {defaultRate ? `₹${defaultRate.value}` : "Live Daily"}
                </span>
              </div>
            </div>

            {/* Today's Stock */}
            <div className="bg-[#F2F4F8] rounded-2xl p-3.5 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white text-[#7C933A] shrink-0">
                <Package className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-medium text-[#4B5262] block leading-tight">
                  Today&apos;s Stock
                </span>
                <span className="text-base font-bold text-[#02060C] truncate block mt-0.5">
                  {defaultStock ? `${defaultStock.value} Trays` : "Available"}
                </span>
              </div>
            </div>

            {/* Shop Location */}
            <div className="bg-[#F2F4F8] rounded-2xl p-3.5 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white text-[#7C933A] shrink-0">
                <MapPinFill className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-medium text-[#4B5262] block leading-tight">
                  Shop Location
                </span>
                <span className="text-base font-bold text-[#02060C] truncate block mt-0.5">
                  {city || "Local Market"}
                </span>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-[#F2F4F8] rounded-2xl p-3.5 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white text-[#7C933A] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-medium text-[#4B5262] block leading-tight">
                  Certifications
                </span>
                <span className="text-base font-bold text-[#02060C] truncate block mt-0.5">
                  {shop.licenseType || "Verified Trader"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Recent Uploads ── */}
        <div className="pt-2 space-y-3">
          <h3 className="text-lg sm:text-xl font-bold text-[#02060C]">
            Recent Uploads
          </h3>

          {posts.length > 0 ? (
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 rounded-2xl overflow-hidden">
              {posts.map((post) => {
                const isVideo = post.mediaType === "video";
                const thumbSrc = optimizeCloudinaryUrl(
                  post.mediaUrl,
                  isVideo ? "videoPoster" : "thumb"
                );
                return (
                  <div
                    key={post._id}
                    onClick={
                      isVideo
                        ? () => setActiveVideoUrl(optimizeCloudinaryUrl(post.mediaUrl, "videoStream"))
                        : undefined
                    }
                    className={`relative aspect-square bg-[#EBECEE] overflow-hidden group ${
                      isVideo ? "cursor-pointer" : ""
                    }`}
                  >
                    <Image
                      src={thumbSrc}
                      alt={post.caption || (isVideo ? "Video post thumbnail" : "Post")}
                      fill
                      className="w-full h-full object-cover"
                      sizes="(max-width: 768px) 33vw, 250px"
                      unoptimized={isCloudinaryUrl(thumbSrc)}
                    />

                    {isVideo && (
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white">
                        <Play className="w-3.5 h-3.5 fill-white" />
                      </div>
                    )}

                    {post.isPinned && (
                      <div className="absolute top-2 left-2 p-1.5 rounded-full bg-[#7C933A] text-white">
                        <Pin className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-[#F2F4F8] rounded-2xl p-8 text-center text-sm font-medium text-[#4B5262]">
              No uploads yet.
            </div>
          )}
        </div>
      </div>

      {activeVideoUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setActiveVideoUrl(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl overflow-hidden bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideoUrl(null)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <video
              src={activeVideoUrl}
              controls
              autoPlay
              playsInline
              className="w-full max-h-[80vh] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
