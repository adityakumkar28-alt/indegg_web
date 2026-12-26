import React from "react";
import type { Metadata } from "next";
import { fetchMerchants } from "@/lib/api";
import MerchantsDirectory from "@/components/MerchantsDirectory";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Verified Poultry Merchants — INDEGG",
  description:
    "Explore certified poultry merchants, wholesalers, and egg traders across India on INDEGG.",
};

export default async function MerchantsPage() {
  const merchantsRes = await fetchMerchants();
  const merchantsList = merchantsRes.data || [];

  return (
    <div className="w-full max-w-[1480px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-8 space-y-6 font-google-sans-flex">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
        <div>
          <span className="text-xs sm:text-sm font-bold text-[#7C933A] block mb-1">
            Commercial Trader Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#02060C]">
            Verified Poultry Merchants
          </h1>
        </div>
        <span className="text-xs sm:text-sm font-medium tabular-nums text-[#4B5262]">
          {merchantsList.length} Certified Operators Active
        </span>
      </div>

      {/* Directory Component */}
      <MerchantsDirectory initialMerchants={merchantsList} />
    </div>
  );
}
