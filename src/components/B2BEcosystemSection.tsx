"use client";

import React from "react";
import Link from "next/link";

interface B2BEcosystemSectionProps {
  onOpenAppModal?: (featureKey: string) => void;
  merchantCount?: number;
}

export default function B2BEcosystemSection({
  onOpenAppModal,
}: B2BEcosystemSectionProps) {
  return (
    <section className="w-full pt-4 font-google-sans-flex">
      {/* Section Header */}
      <div className="mb-6">
        <span className="text-xs sm:text-sm font-bold text-[#7C933A] block mb-1 font-google-sans-flex">
          Business Tools
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#02060C] tracking-tight font-google-sans-flex">
          Tools for Poultry Businesses
        </h2>
        <p className="text-sm sm:text-base font-medium text-[#4B5262] mt-1 max-w-2xl font-google-sans-flex">
          Practical features designed for egg wholesalers, poultry traders, feed dealers, and commercial farm owners.
        </p>
      </div>

      {/* 3-Column Enterprise Cards — Flat Borderless Swiggy-Grade Cards with Theme Green Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Verified Merchants Network */}
        <div className="bg-[#F2F4F8] rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center p-2 mb-6">
              <img
                src="/assets/cmerchant_ie.webp"
                alt="Merchants Directory"
                className="w-10 h-10 object-contain"
              />
            </div>

            <h3 className="text-xl font-bold text-[#02060C] tracking-tight font-google-sans-flex">
              Merchants Directory
            </h3>
            <p className="text-sm sm:text-[15px] text-[#4B5262] font-medium mt-2.5 leading-relaxed font-google-sans-flex">
              Connect directly with verified poultry wholesalers and suppliers across production clusters via phone or WhatsApp.
            </p>
          </div>

          <Link
            className="mt-8 w-full bg-[#7C933A] hover:bg-[#687C2E] text-white text-sm font-bold py-3 px-5 rounded-xl text-center transition-colors block cursor-pointer font-google-sans-flex"
            href="/merchants"
          >
            Browse Verified Merchants &rarr;
          </Link>
        </div>

        {/* Card 2: Smart Bill Book & Digital Khata */}
        <div className="bg-[#F2F4F8] rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center p-2 mb-6">
              <img
                src="/assets/bill_ie.webp"
                alt="Smart Bill Book & Khata"
                className="w-10 h-10 object-contain"
              />
            </div>

            <h3 className="text-xl font-bold text-[#02060C] tracking-tight font-google-sans-flex">
              Smart Bill Book &amp; Khata
            </h3>
            <p className="text-sm sm:text-[15px] text-[#4B5262] font-medium mt-2.5 leading-relaxed font-google-sans-flex">
              Create GST and mandi bills, track customer khata credit balances, and share PDF statements with clients on phone.
            </p>
          </div>

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => onOpenAppModal?.("smart_bill_book")}
            className="mt-8 w-full bg-[#7C933A] hover:bg-[#687C2E] text-white text-sm font-bold py-3 px-5 rounded-xl text-center transition-colors block cursor-pointer font-google-sans-flex"
          >
            Open in INDEGG App &rarr;
          </button>
        </div>

        {/* Card 3: Commercial Merchant Storefront */}
        <div className="bg-[#F2F4F8] rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center p-2 mb-6">
              <img
                src="/assets/iehen.webp"
                alt="Merchant Storefront"
                className="w-10 h-10 object-contain"
              />
            </div>

            <h3 className="text-xl font-bold text-[#02060C] tracking-tight font-google-sans-flex">
              Register Merchant Storefront
            </h3>
            <p className="text-sm sm:text-[15px] text-[#4B5262] font-medium mt-2.5 leading-relaxed font-google-sans-flex">
              List your shop on the web, post daily selling rates, get verified with trade license, and grow your customer base.
            </p>
          </div>

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => onOpenAppModal?.("merchant_storefront")}
            className="mt-8 w-full bg-[#7C933A] hover:bg-[#687C2E] text-white text-sm font-bold py-3 px-5 rounded-xl text-center transition-colors block cursor-pointer font-google-sans-flex"
          >
            Launch Storefront &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
