import React from "react";
import Link from "next/link";
import { ArrowLeft, Store, TrendingUp } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center space-y-5">
      <div className="w-16 h-16 rounded-2xl bg-[#F4F6EE] flex items-center justify-center text-[#63772D] mx-auto">
        <Store className="w-8 h-8" />
      </div>
      <div className="space-y-1.5">
        <h2 className="text-2xl font-bold text-[#2C3036]">Page Not Found</h2>
        <p className="text-sm text-[#5A5A6D]">
          The merchant profile or page you are looking for does not exist or may have been moved.
        </p>
      </div>
      <div className="flex items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#7C933A] text-white font-semibold text-xs hover:bg-[#63772D] transition-colors"
        >
          <TrendingUp className="w-4 h-4" />
          <span>Live Egg Rates</span>
        </Link>
        <Link
          href="/merchants"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#EBECEE] text-[#2C3036] font-semibold text-xs hover:bg-[#F2F4F8] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Merchants Directory</span>
        </Link>
      </div>
    </div>
  );
}
