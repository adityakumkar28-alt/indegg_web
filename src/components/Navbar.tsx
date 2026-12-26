"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import MapPinFill from "./MapPinFill";
import { useLocation } from "@/context/LocationContext";
import { formatLocationPill } from "@/lib/locationService";

interface NavbarProps {
  onOpenAppModal?: (feature?: string) => void;
}

export default function Navbar({ onOpenAppModal }: NavbarProps) {
  const pathname = usePathname();
  const { userLocation, openLocationModal } = useLocation();

  const isHome = pathname === "/";
  const isMerchants =
    pathname.startsWith("/merchants") ||
    pathname.startsWith("/shop") ||
    pathname.startsWith("/@");

  const isLegalPage =
    pathname === "/terms" ||
    pathname === "/privacy-policy" ||
    pathname === "/account-deletion" ||
    pathname === "/delete-account";

  const getLegalTitle = () => {
    if (pathname === "/terms") return "TERMS AND CONDITIONS";
    if (pathname === "/privacy-policy") return "PRIVACY POLICY";
    if (pathname === "/account-deletion") return "ACCOUNT & DATA DELETION";
    if (pathname === "/delete-account") return "DELETE ACCOUNT";
    return "";
  };

  if (isLegalPage) {
    return (
      <header className="sticky top-0 z-40 h-[72px] sm:h-[78px] bg-white border-b border-[#E5E8EB]">
        <div className="w-full max-w-[1280px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-8 h-full flex items-center justify-between gap-4 font-google-sans-flex">
          {/* Swiggy-Grade Minimal Legal Brand Header */}
          <Link
            href="/"
            className="flex items-center gap-3.5 sm:gap-4 shrink-0 hover:opacity-90 transition-opacity"
            aria-label="INDEGG Home"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#7C933A] p-2 flex items-center justify-center shrink-0">
              <img
                src="/indegg_app_logo.png"
                alt="INDEGG"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-wider text-[#02060C] uppercase font-google-sans-flex">
              {getLegalTitle()}
            </span>
          </Link>

          <Link
            href="/"
            className="text-sm font-semibold text-[#7C933A] hover:text-[#5A6B28] transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 h-[72px] sm:h-[80px] bg-[#7C933A]">
      <div className="w-full max-w-[1480px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 h-full flex items-center justify-between gap-4 font-google-sans-flex">

        {/* Left: Brand with Logo, Name & Tagline */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <Link href="/" className="flex items-center gap-3 sm:gap-3.5 shrink-0 group">
            <img
              src="/indegg_app_logo.png"
              alt="INDEGG"
              className="w-11 h-11 sm:w-12 sm:h-12 object-contain group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span className="text-[22px] sm:text-[26px] font-black tracking-tight text-white font-google-sans-flex leading-none">
                INDEGG
              </span>
              <span className="text-[11px] sm:text-[13px] font-semibold tracking-wide text-white/95 font-google-sans-flex mt-1">
                India&apos;s Poultry App
              </span>
            </div>
          </Link>

          {/* Desktop Flat White Location Selector (Black Text, Upgraded Size) */}
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => openLocationModal(2)}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-white/95 text-[#02060C] text-[14px] sm:text-[15px] font-bold transition-colors cursor-pointer shadow-none"
          >
            <MapPinFill className="w-4 h-4 shrink-0 text-[#7C933A]" />
            <span className="truncate max-w-[160px] text-[#02060C] font-bold">
              {userLocation ? formatLocationPill(userLocation) : "Select City"}
            </span>
            <ChevronDown className="w-4 h-4 shrink-0 text-[#02060C]" />
          </button>
        </div>

        {/* Center / Desktop Nav Links (Clean, Readable & Prominent) */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          <Link
            href="/"
            className={`text-[15px] sm:text-[16px] transition-colors ${
              isHome
                ? "font-extrabold text-white"
                : "font-semibold text-white/90 hover:text-white"
            }`}
          >
            Live Egg Rates
          </Link>
          <Link
            href="/merchants"
            className={`text-[15px] sm:text-[16px] transition-colors ${
              isMerchants
                ? "font-extrabold text-white"
                : "font-semibold text-white/90 hover:text-white"
            }`}
          >
            Verified Merchants
          </Link>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Mobile Flat White Location Selector */}
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => openLocationModal(2)}
            className="sm:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-[13px] font-bold text-[#02060C] cursor-pointer"
          >
            <MapPinFill className="w-3.5 h-3.5 shrink-0 text-[#7C933A]" />
            <span className="truncate max-w-[100px] text-[#02060C] font-bold">
              {userLocation ? formatLocationPill(userLocation) : "City"}
            </span>
            <ChevronDown className="w-3.5 h-3.5 shrink-0 text-[#02060C]" />
          </button>

          {/* Mobile Merchants shortcut */}
          <Link
            href="/merchants"
            className="md:hidden px-3.5 py-1.5 rounded-xl text-[13px] font-semibold bg-white/15 text-white"
          >
            Merchants
          </Link>

          {/* Clean Primary Solid App Button (Upgraded Size & Weight) */}
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => onOpenAppModal?.("INDEGG Mobile App")}
            className="bg-white hover:bg-white/95 text-[#5A6B28] text-[14px] sm:text-[15px] font-extrabold px-4 sm:px-6 py-2.5 rounded-xl transition-all active:scale-95 cursor-pointer shadow-xs"
          >
            Get Android App
          </button>
        </div>
      </div>
    </header>
  );
}
