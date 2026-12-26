import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Merchant } from "@/lib/types";
import { isCloudinaryUrl, optimizeCloudinaryUrl } from "@/lib/cloudinary";
import VerifiedBadge from "./VerifiedBadge";
import MapPinFill from "./MapPinFill";
import { Users } from "lucide-react";

interface MerchantCardProps {
  shop: Merchant;
}

function getInitials(name?: string): string {
  if (!name) return "SH";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

export default function MerchantCard({ shop }: MerchantCardProps) {
  const ownerName =
    (shop.ownerName || "").trim() ||
    (typeof shop.ownerId === "object" && shop.ownerId !== null
      ? shop.ownerId.name || "Verified Trader"
      : typeof shop.ownerId === "string" && (shop.ownerId as string).trim().length > 0
      ? shop.ownerId
      : "Verified Trader");

  const cleanHandle = (shop.shopId || "").replace(/^@/, "").trim();
  const profileHref = cleanHandle ? `/@${cleanHandle}` : `/shop/${shop._id}`;

  const district = (shop.district || shop.city || "").replace("Update District", "").trim();
  const state = (shop.state || "").trim();
  const locationText = [district, state].filter(Boolean).join(", ") || "India";

  return (
    <Link
      href={profileHref}
      className="bg-[#F2F4F8] hover:bg-[#EAEFF5] rounded-2xl px-5 py-4 flex items-center relative overflow-hidden transition-colors font-google-sans-flex"
    >
      {/* Left indicator bar in #7C933A */}
      <div className="w-1.5 h-10 bg-[#7C933A] rounded-full shrink-0 mr-3.5" />

      {/* Avatar: 52x52px circle (Borderless) */}
      <div className="relative w-[52px] h-[52px] rounded-full overflow-hidden shrink-0 bg-white flex items-center justify-center mr-3.5">
        {shop.profilePic ? (
          <Image
            src={optimizeCloudinaryUrl(shop.profilePic, "avatar")}
            alt={shop.shopName}
            fill
            className="w-[52px] h-[52px] rounded-full object-cover"
            sizes="52px"
            unoptimized={isCloudinaryUrl(shop.profilePic)}
          />
        ) : (
          <span className="font-bold text-[17px] text-[#02060C] select-none">
            {getInitials(shop.shopName || ownerName)}
          </span>
        )}
      </div>

      {/* Middle Column */}
      <div className="flex-1 min-w-0 pr-2">
        {/* Shop Name + Verified Badge */}
        <div className="flex items-center gap-1.5 min-w-0">
          <h3 className="text-base font-bold text-[#02060C] truncate leading-tight font-google-sans-flex">
            {shop.shopName}
          </h3>
          <VerifiedBadge size={16} />
        </div>

        {/* Owner Name + @shopId */}
        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
          <span className="text-xs sm:text-sm font-semibold text-[#02060C] font-google-sans-flex">
            By {ownerName}
          </span>
          {cleanHandle && (
            <span className="text-xs font-medium text-[#4B5262] font-google-sans-flex">
              @{cleanHandle}
            </span>
          )}
        </div>

        {/* Location text */}
        <div className="flex items-center gap-1.5 mt-1 text-xs text-[#4B5262] font-medium truncate font-google-sans-flex">
          <MapPinFill className="w-3.5 h-3.5 text-[#7C933A] shrink-0" />
          <span className="truncate">{locationText}</span>
        </div>
      </div>

      {/* Right Side: Connections count */}
      <div className="flex flex-col items-center justify-center shrink-0 pl-1 font-google-sans-flex">
        <Users className="w-4 h-4 text-[#7C933A] shrink-0" />
        <span className="text-sm tabular-nums font-bold text-[#63772D] leading-tight mt-0.5">
          {shop.connectionsCount || 0}
        </span>
      </div>
    </Link>
  );
}
