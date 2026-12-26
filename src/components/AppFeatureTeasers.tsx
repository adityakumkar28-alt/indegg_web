"use client";

import React from "react";
import { ArrowRight, Lock } from "lucide-react";

interface AppFeatureTeasersProps {
  onSelectFeature?: (featureKey: string) => void;
  onOpenModal?: (featureKey: string) => void;
}

const FEATURES = [
  {
    key: "advance_rates",
    title: "Advance Egg Rates",
    subtitle: "Tomorrow's projected mandi opening benchmarks before official release",
    badge: "App Exclusive",
    preview: "₹5•• / 100",
    icon: "/assets/advancerate.webp",
  },
  {
    key: "broiler_rates",
    title: "Daily Broiler Farm Rates",
    subtitle: "Live All-India poultry association farm-gate broiler trading indices",
    badge: "App Exclusive",
    preview: "₹1•• / KG",
    icon: "/assets/chickenrate.webp",
  },
  {
    key: "history_rates",
    title: "6-Year Rate Trends",
    subtitle: "2020–2026 historical monthly mandi sheets and price volatility graphs",
    badge: "App Exclusive",
    preview: "2020 – 2026",
    icon: "/assets/ietegg.webp",
  },
];

export default function AppFeatureTeasers({
  onSelectFeature,
  onOpenModal,
}: AppFeatureTeasersProps) {
  const handleTrigger = (key: string) => {
    if (onSelectFeature) onSelectFeature(key);
    else if (onOpenModal) onOpenModal(key);
  };

  return (
    <section className="w-full pt-2 font-google-sans-flex">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs sm:text-sm font-bold text-[#7C933A] block mb-1 font-google-sans-flex">
            More Rates
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#02060C] tracking-tight font-google-sans-flex">
            Broiler, Chicks &amp; Historical Rates
          </h2>
        </div>
        <div className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5262] font-google-sans-flex">
          <Lock className="w-3.5 h-3.5 text-[#7C933A]" />
          <span>Available on INDEGG App</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {FEATURES.map((item) => (
          <button
            key={item.key}
            type="button"
            suppressHydrationWarning
            onClick={() => handleTrigger(item.key)}
            className="w-full text-left bg-[#F2F4F8] rounded-2xl p-6 flex items-center gap-4 cursor-pointer hover:bg-[#EAEFF5] transition-colors font-google-sans-flex"
          >
            <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center shrink-0 p-2.5">
              <img
                src={item.icon}
                alt={item.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-bold text-[#7C933A] font-google-sans-flex">
                  {item.badge}
                </span>
                <span className="text-xs tabular-nums font-medium text-[#4B5262] font-google-sans-flex">
                  &bull; {item.preview}
                </span>
              </div>

              <h3 className="text-base font-bold text-[#02060C] truncate font-google-sans-flex">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#4B5262] font-medium line-clamp-1 mt-0.5 font-google-sans-flex">
                {item.subtitle}
              </p>
            </div>

            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0">
              <ArrowRight className="w-4 h-4 text-[#02060C]" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
