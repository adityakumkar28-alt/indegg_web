"use client";

import React, { useState, useEffect } from "react";
import { BannerSlide, ComputedRateCity, MarketAnalysisData } from "@/lib/types";
import { fetchClientBanners } from "@/lib/api";
import { useLocation } from "@/context/LocationContext";
import AdBannerSlider from "./AdBannerSlider";
import AppFeatureTeasers from "./AppFeatureTeasers";
import MarketAnalysisPanel from "./MarketAnalysisPanel";
import RatesDashboard from "./RatesDashboard";
import B2BEcosystemSection from "./B2BEcosystemSection";
import DownloadAppModal, { AppExclusiveFeatureInfo } from "./DownloadAppModal";

interface HomeClientViewProps {
  slides: BannerSlide[];
  initialRates: ComputedRateCity[];
  dateStr: string;
  states: string[];
  analysis: MarketAnalysisData;
}

export default function HomeClientView({
  slides,
  initialRates,
  dateStr,
  states,
  analysis,
}: HomeClientViewProps) {
  const { userLocation } = useLocation();
  const [banners, setBanners] = useState<BannerSlide[]>(slides);
  const [selectedState, setSelectedState] = useState<string>("All States");

  const [activeModalFeature, setActiveModalFeature] = useState<
    AppExclusiveFeatureInfo | string | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Sync banners strictly with active user city
  useEffect(() => {
    if (!userLocation?.city) return;
    let isMounted = true;

    fetchClientBanners(userLocation.city).then((newSlides) => {
      if (isMounted) {
        setBanners(newSlides);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [userLocation?.city]);

  const handleOpenFeatureModal = (
    feature?: AppExclusiveFeatureInfo | string
  ) => {
    setActiveModalFeature(feature || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setActiveModalFeature(null);
  };

  const allStatesList = ["All States", ...states];

  return (
    <div className="w-full bg-[#FFFFFF] min-h-screen">
      <div className="w-full max-w-[1480px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-8 space-y-10 font-google-sans-flex">
        {/* ── 1. ASYMMETRIC HERO & EXCHANGE BILLBOARD (12-Column Commercial Grid) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-4 sm:pt-6 pb-6">
          {/* Left Column (7 Cols) — Market Terminal Header */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Well-structured, readable, minimal feed & date info (not theme green) */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F2F4F8] text-[#4B5262] text-xs sm:text-[13px] font-medium mb-3.5">
                <span className="w-2 h-2 rounded-full bg-[#7C933A] shrink-0" />
                <span className="text-[#02060C] font-semibold">Daily NECC Egg Rates</span>
                <span className="text-[#8E95A2]">&bull;</span>
                <span>{dateStr || "Today"}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#02060C] tracking-tight leading-[1.15] font-google-sans-flex">
                Live Wholesale Poultry &amp; Egg Rates
              </h1>

              <p className="text-base sm:text-lg text-[#4B5262] font-medium mt-3.5 max-w-xl leading-relaxed font-google-sans-flex">
                Real-time NECC wholesale benchmarks, farm broiler rates, and verified trading network across India.
              </p>
            </div>

            {/* Horizontal State Filter Strip */}
            <div className="mt-8 pt-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs sm:text-sm font-bold text-[#02060C] font-google-sans-flex">
                  Filter by State
                </span>
                <span className="text-xs text-[#4B5262] font-medium font-google-sans-flex">
                  {states.length} States
                </span>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
                {allStatesList.map((stateName) => {
                  const isActive = selectedState === stateName;
                  return (
                    <button
                      key={stateName}
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setSelectedState(stateName)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shrink-0 transition-colors cursor-pointer font-google-sans-flex ${
                        isActive
                          ? "bg-[#7C933A] text-white"
                          : "bg-[#F2F4F8] text-[#02060C] hover:bg-[#E5E8EB]"
                      }`}
                    >
                      {stateName}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column (5 Cols) — Strict Landscape District Billboard */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="w-full rounded-2xl overflow-hidden bg-[#F2F4F8]">
              <AdBannerSlider
                slides={banners}
                city={userLocation?.city || "Thane"}
                onOpenAppModal={(feat) => handleOpenFeatureModal(feat)}
              />
            </div>
          </div>
        </div>

        {/* ── 2. TOP EGG MARKET ANALYSIS SECTION ── */}
        <MarketAnalysisPanel analysis={analysis} date={dateStr} />

        {/* ── 3. SWISS FINANCIAL DATA TERMINAL (Rates Dashboard) ── */}
        <RatesDashboard
          cities={initialRates}
          states={states}
          date={dateStr}
          selectedState={selectedState}
          onSelectState={setSelectedState}
        />

        {/* ── 4. MORE LIVE POULTRY MARKETS (App Feature Teasers) ── */}
        <AppFeatureTeasers onSelectFeature={handleOpenFeatureModal} />

        {/* ── 5. B2B INFRASTRUCTURE SECTION ── */}
        <B2BEcosystemSection onOpenAppModal={handleOpenFeatureModal} />

        {/* ── CONTEXTUAL DOWNLOAD APP MODAL ── */}
        <DownloadAppModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          feature={activeModalFeature}
        />
      </div>
    </div>
  );
}
