"use client";

import React, { useState, useMemo } from "react";
import { Merchant } from "@/lib/types";
import MerchantCard from "./MerchantCard";
import { Search, X } from "lucide-react";
import MapPinFill from "./MapPinFill";
import { useLocation } from "@/context/LocationContext";

interface MerchantsDirectoryProps {
  initialMerchants: Merchant[];
}

export default function MerchantsDirectory({ initialMerchants }: MerchantsDirectoryProps) {
  const { userLocation } = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState("All States");
  const [sortBy, setSortBy] = useState<"popular" | "newest" | "name">("popular");
  const [localOnly, setLocalOnly] = useState(false);

  // Extract unique states
  const states = useMemo(() => {
    const set = new Set<string>();
    initialMerchants.forEach((m) => {
      if (m.state && m.state.trim().length > 0) {
        set.add(m.state.trim());
      }
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [initialMerchants]);

  // Count merchants in user's active city
  const localCityCount = useMemo(() => {
    if (!userLocation?.city) return 0;
    const target = userLocation.city.toLowerCase();
    return initialMerchants.filter(
      (m) =>
        (m.city && m.city.toLowerCase() === target) ||
        (m.district && m.district.toLowerCase() === target)
    ).length;
  }, [initialMerchants, userLocation?.city]);

  // Filter & sort
  const filteredMerchants = useMemo(() => {
    let list = initialMerchants.filter((m) => {
      if (localOnly && userLocation?.city) {
        const target = userLocation.city.toLowerCase();
        const matchesCity =
          (m.city && m.city.toLowerCase() === target) ||
          (m.district && m.district.toLowerCase() === target);
        if (!matchesCity) return false;
      } else if (selectedState !== "All States") {
        if (m.state !== selectedState) return false;
      }

      const q = searchQuery.trim().toLowerCase();
      const ownerName =
        (m.ownerName || "").trim() ||
        (typeof m.ownerId === "object"
          ? m.ownerId?.name || ""
          : typeof m.ownerId === "string"
          ? m.ownerId
          : "");
      const matchesSearch =
        !q ||
        m.shopName.toLowerCase().includes(q) ||
        (m.city && m.city.toLowerCase().includes(q)) ||
        (m.district && m.district.toLowerCase() === targetOrDistrict(m.district, q)) ||
        (m.shopId && m.shopId.toLowerCase().includes(q)) ||
        ownerName.toLowerCase().includes(q);

      return matchesSearch;
    });

    function targetOrDistrict(dist: string | undefined, q: string) {
      return dist && dist.toLowerCase().includes(q) ? dist.toLowerCase() : "";
    }

    list = [...list].sort((a, b) => {
      if (sortBy === "popular") {
        return (b.connectionsCount || 0) - (a.connectionsCount || 0);
      }
      if (sortBy === "newest") {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
      }
      if (sortBy === "name") {
        return a.shopName.localeCompare(b.shopName);
      }
      return 0;
    });

    return list;
  }, [initialMerchants, selectedState, searchQuery, sortBy, localOnly, userLocation?.city]);

  return (
    <div className="space-y-4 font-google-sans-flex">
      {/* ── Search & Filter Controls (Borderless Flat Container) ── */}
      <div className="bg-[#F2F4F8] rounded-2xl p-4 sm:p-5 space-y-4 font-google-sans-flex">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4B5262]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search merchant, owner, district, or city..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white text-xs sm:text-sm font-medium text-[#02060C] placeholder:text-[#4B5262] focus:outline-none transition-colors font-google-sans-flex"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-[#4B5262] hover:text-[#02060C] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort Selector */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3.5 py-2.5 rounded-xl bg-white text-xs font-semibold text-[#02060C] focus:outline-none cursor-pointer font-google-sans-flex"
          >
            <option value="popular">Most Connected</option>
            <option value="newest">Newest First</option>
            <option value="name">Company Name (A-Z)</option>
          </select>
        </div>

        {/* State & City Filter Pills (Borderless) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none no-scrollbar">
          {/* Local City Pill if location is locked */}
          {userLocation?.city && (
            <button
              type="button"
              onClick={() => {
                setLocalOnly(!localOnly);
                if (!localOnly) setSelectedState("All States");
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
                localOnly
                  ? "bg-[#7C933A] text-white"
                  : "bg-white text-[#63772D] hover:bg-[#EBF0D8]"
              }`}
            >
              <MapPinFill className="w-3 h-3" />
              <span>In {userLocation.city}</span>
              <span className="opacity-80 text-[11px] tabular-nums">({localCityCount})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setSelectedState("All States");
              setLocalOnly(false);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedState === "All States" && !localOnly
                ? "bg-[#7C933A] text-white"
                : "bg-white text-[#02060C] hover:bg-[#EAEFF5]"
            }`}
          >
            All States ({initialMerchants.length})
          </button>
          {states.map((st) => {
            const count = initialMerchants.filter((m) => m.state === st).length;
            const isSelected = selectedState === st && !localOnly;
            return (
              <button
                key={st}
                type="button"
                onClick={() => {
                  setSelectedState(st);
                  setLocalOnly(false);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#7C933A] text-white"
                    : "bg-white text-[#02060C] hover:bg-[#EAEFF5]"
                }`}
              >
                {st} <span className="opacity-70 text-[11px] tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Merchant Cards Grid ── */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-[#4B5262] font-medium px-1">
        <span>
          Showing <strong className="text-[#02060C] font-bold">{filteredMerchants.length}</strong> of{" "}
          <strong className="text-[#02060C] font-bold">{initialMerchants.length}</strong> certified traders
          {localOnly && userLocation?.city && ` in ${userLocation.city}`}
        </span>
      </div>

      {filteredMerchants.length === 0 ? (
        <div className="bg-[#F2F4F8] rounded-2xl p-10 text-center space-y-2 font-google-sans-flex">
          <p className="text-sm font-bold text-[#02060C]">
            No verified merchants found.
          </p>
          <p className="text-xs sm:text-sm text-[#4B5262] font-medium">
            {localOnly && userLocation?.city
              ? `There are currently no listed merchants in ${userLocation.city}. Try browsing "All States".`
              : "Try adjusting your search query or state filter."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMerchants.map((merchant) => (
            <MerchantCard key={merchant._id} shop={merchant} />
          ))}
        </div>
      )}
    </div>
  );
}
