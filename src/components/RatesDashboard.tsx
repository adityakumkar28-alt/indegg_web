"use client";

import React, { useState, useMemo } from "react";
import { ComputedRateCity } from "@/lib/types";
import RateCard from "./RateCard";
import { Search, X } from "lucide-react";

interface RatesDashboardProps {
  cities: ComputedRateCity[];
  states: string[];
  date?: string;
  selectedState?: string;
  onSelectState?: (state: string) => void;
}

export default function RatesDashboard({
  cities,
  states,
  date,
  selectedState: controlledState,
  onSelectState: controlledOnSelectState,
}: RatesDashboardProps) {
  const [internalState, setInternalState] = useState<string>("All States");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const activeState = controlledState !== undefined ? controlledState : internalState;
  const handleSelectState = (st: string) => {
    if (controlledOnSelectState) {
      controlledOnSelectState(st);
    } else {
      setInternalState(st);
    }
  };

  const filteredCities = useMemo(() => {
    return cities.filter((item) => {
      const matchesState =
        activeState === "All States" ||
        item.state.toLowerCase() === activeState.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.city.toLowerCase().includes(q) ||
        item.state.toLowerCase().includes(q);
      return matchesState && matchesSearch;
    });
  }, [cities, activeState, searchQuery]);

  const allStatesList = ["All States", ...states];

  return (
    <section className="w-full space-y-4 pt-2 font-google-sans-flex">
      {/* ── Table Controls Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs sm:text-sm font-bold text-[#7C933A] block mb-1 font-google-sans-flex">
            Daily Mandi Rates
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#02060C] tracking-tight font-google-sans-flex">
            Live NECC Egg Rates
          </h2>
          <p className="text-xs sm:text-sm font-medium text-[#4B5262] mt-0.5 font-google-sans-flex">
            {filteredCities.length} Mandis across India {date ? `• ${date}` : ""}
          </p>
        </div>

        {/* Clean Enterprise Borderless Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#4B5262] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            suppressHydrationWarning
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search mandi, city, or state..."
            className="w-full bg-[#F2F4F8] focus:bg-[#EAEFF5] rounded-xl pl-10 pr-9 py-2.5 text-xs sm:text-sm font-medium text-[#02060C] placeholder:text-[#4B5262] outline-none transition-colors font-google-sans-flex"
          />
          {searchQuery && (
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4B5262] hover:text-[#02060C] p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* ── Horizontal State Scroller Strip (Borderless) ── */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none no-scrollbar">
        {allStatesList.map((stateName) => {
          const isActive = activeState === stateName;
          return (
            <button
              key={stateName}
              type="button"
              suppressHydrationWarning
              onClick={() => handleSelectState(stateName)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold shrink-0 transition-colors cursor-pointer font-google-sans-flex ${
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

      {/* ── FINANCIAL COMMODITY TABLE (Clean Flat Borderless) ── */}
      <div className="w-full">
        {/* Desktop Table Header */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 bg-[#F2F4F8] text-[12px] font-bold text-[#4B5262] rounded-t-xl font-google-sans-flex">
          <div className="col-span-4">Mandi / City</div>
          <div className="col-span-3 text-right">100 Eggs (NECC)</div>
          <div className="col-span-2 text-center">24h Change</div>
          <div className="col-span-2 text-right">Tray (30 Eggs)</div>
          <div className="col-span-1 text-right">Per Egg</div>
        </div>

        {/* Table Body Rows */}
        <div className="flex flex-col">
          {filteredCities.map((item) => (
            <RateCard key={item._id || `${item.city}-${item.state}`} item={item} />
          ))}

          {filteredCities.length === 0 && (
            <div className="w-full bg-[#F2F4F8] rounded-xl p-10 text-center space-y-2 font-google-sans-flex">
              <p className="text-sm font-bold text-[#02060C]">
                No mandi rates match your filter criteria.
              </p>
              <p className="text-xs sm:text-sm text-[#4B5262] font-medium">
                Try adjusting your search query or selecting &quot;All States&quot;.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
