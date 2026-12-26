"use client";

import React from "react";
import Image from "next/image";
import { X, Smartphone, Download, CheckCircle2 } from "lucide-react";

export interface AppExclusiveFeatureInfo {
  title: string;
  subtitle: string;
  iconUrl?: string;
  badge?: string;
  benefits?: string[];
  ctaText?: string;
}

const FEATURE_PRESETS: Record<string, AppExclusiveFeatureInfo> = {
  advance_rates: {
    title: "Advance Egg Rates",
    subtitle:
      "Check tomorrow's predicted mandi rates 12 hours before standard market declarations.",
    iconUrl: "/assets/advancerate.webp",
    badge: "12-Hr Advance Rates",
    benefits: [
      "Exclusive advance price predictions for 40+ wholesale mandis",
      "Volume-weighted trend indicators before morning market declarations",
      "Automated push notifications sent every evening at 6:00 PM",
    ],
    ctaText: "Unlock Advance Rates in INDEGG App",
  },
  broiler_rates: {
    title: "Daily Broiler Poultry Rates",
    subtitle:
      "Live association rates for Broiler chicken, parent bird, and day-old chicks across India.",
    iconUrl: "/assets/chickenrate.webp",
    badge: "Association Rates",
    benefits: [
      "Live farm-gate and wholesale broiler prices updated daily",
      "Poultry association feeds (Venky's, IB Group, Suguna & local belts)",
      "Daily culled bird rates, weight trends, and feed price updates",
    ],
    ctaText: "View Broiler Rates in INDEGG App",
  },
  history_rates: {
    title: "Past 6 Years Egg Rates",
    subtitle:
      "2021–2026 historical month sheets, seasonal price averages, and multi-year city trend charts.",
    iconUrl: "/assets/ietegg.webp",
    badge: "Historical Archive",
    benefits: [
      "Complete day-by-day month sheets from 2021 to 2026",
      "City-wise seasonal high/low spread comparisons",
      "Downloadable and shareable rate sheets for accounting verification",
    ],
    ctaText: "Explore Historical Rates in INDEGG App",
  },
  smart_bill_book: {
    title: "Smart Bill Book & Poultry Khata",
    subtitle:
      "Professional mobile billing and digital Khata ledger built specifically for egg traders.",
    iconUrl: "/assets/bill_ie.webp",
    badge: "Billing & Khata",
    benefits: [
      "Instant tray, cart & piece bill calculator with custom rates",
      "1-Tap PDF invoice generation & direct WhatsApp sharing",
      "Customer credit (Khata) ledger with automated balance tracking",
      "Works 100% offline without internet connection in mandi yards",
    ],
    ctaText: "Download INDEGG App for Smart Billing",
  },
  become_merchant: {
    title: "Become a Verified Merchant on INDEGG",
    subtitle:
      "Complete a simple 2-minute KYC verification to get your verified badge and @shopId storefront.",
    iconUrl: "/assets/cmerchant_ie.webp",
    badge: "Verified Storefront",
    benefits: [
      "Permanent branded web storefront (indegg.in/@your-shop)",
      "Verified badge building trust with wholesale buyers across India",
      "Update and broadcast your daily selling rates & stock status live",
      "Priority sponsorship eligibility for top banner slots in your district",
    ],
    ctaText: "Complete KYC on INDEGG Mobile App",
  },
};

interface DownloadAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature?: AppExclusiveFeatureInfo | string | null;
}

export default function DownloadAppModal({
  isOpen,
  onClose,
  feature,
}: DownloadAppModalProps) {
  if (!isOpen) return null;

  const resolvedFeature: AppExclusiveFeatureInfo =
    typeof feature === "string"
      ? FEATURE_PRESETS[feature] || {
          title: feature,
          subtitle:
            "Fastest live NECC rates, merchant directory, daily stock alerts & smart billing.",
          iconUrl: "/assets/INDEGGLOGO.png",
          badge: "App Feature",
          ctaText: "Download INDEGG App",
        }
      : feature || {
          title: "Get the INDEGG Mobile App",
          subtitle:
            "Fastest live NECC rates, merchant directory, daily stock alerts & smart billing.",
          iconUrl: "/assets/INDEGGLOGO.png",
          badge: "App Exclusive",
        };

  const title = resolvedFeature.title || "Get the INDEGG Mobile App";
  const subtitle =
    resolvedFeature.subtitle ||
    "Fastest live NECC rates, merchant directory, daily stock alerts & smart billing.";
  const iconUrl = resolvedFeature.iconUrl || "/assets/INDEGGLOGO.png";
  const badge = resolvedFeature.badge || "App Exclusive";
  const benefits = resolvedFeature.benefits || [
    "Real-time instant rate notifications every 5 minutes",
    "Verified merchant connections & direct WhatsApp trade chat",
    "Generate professional GST poultry invoices & customer Khata on phone",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in font-google-sans-flex">
      <div className="relative w-full max-w-md bg-white rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F2F4F8]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#F4F6EE] flex items-center justify-center text-[#63772D] shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <span className="font-bold text-[15px] text-[#02060C] tracking-tight">
              INDEGG Mobile App
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#4B5262] hover:bg-[#E5E8EB] transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="text-center space-y-2">
            <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl overflow-hidden bg-[#F4F6EE] mb-1">
              <Image
                src={iconUrl}
                alt={title}
                width={64}
                height={64}
                className="w-full h-full object-contain p-1.5"
              />
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 mb-1.5 text-xs font-semibold bg-[#F4F6EE] text-[#63772D] rounded-full">
                {badge}
              </span>
              <h3 className="text-xl font-bold text-[#02060C] leading-snug">
                {title}
              </h3>
            </div>
            <p className="text-sm text-[#4B5262] font-medium leading-relaxed max-w-xs mx-auto">
              {subtitle}
            </p>
          </div>

          {/* Benefits list (Borderless) */}
          <div className="bg-[#F2F4F8] rounded-2xl p-4 space-y-2.5 text-xs sm:text-sm font-medium text-[#02060C]">
            {benefits.map((b, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7C933A] shrink-0 mt-0.5" />
                <span className="leading-snug">{b}</span>
              </div>
            ))}
          </div>

          {/* Action button (Single clean option, no confusion) */}
          <div className="pt-1">
            <a
              href="https://egg-rate-backend.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl bg-[#7C933A] hover:bg-[#687C2E] text-white font-bold text-sm sm:text-base transition-colors cursor-pointer shadow-none"
            >
              <Download className="w-5 h-5" />
              <span>{resolvedFeature.ctaText || "Download Android App"}</span>
            </a>
          </div>

          <p className="text-center text-xs text-[#8E95A2] font-medium">
            Trusted by 10,000+ poultry farmers, traders &amp; egg wholesalers across India
          </p>
        </div>
      </div>
    </div>
  );
}
