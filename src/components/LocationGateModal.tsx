"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useLocation } from "@/context/LocationContext";
import {
  getAllMasterStates,
  getDistrictsForState,
  getAllMasterCities,
  POPULAR_HUBS,
  FlattenedCity,
} from "@/lib/locationService";
import MapPinFill from "./MapPinFill";
import {
  Navigation,
  Search,
  X,
  Loader2,
  AlertCircle,
  RotateCw,
  ChevronRight,
  Check,
} from "lucide-react";

export default function LocationGateModal() {
  const {
    userLocation,
    isInitialized,
    isModalOpen,
    modalStage,
    isGpsResolving,
    gpsError,
    openLocationModal,
    closeLocationModal,
    setManualCity,
    triggerGpsDetection,
  } = useLocation();

  const [searchQuery, setSearchQuery] = useState("");
  const allStates = useMemo(() => getAllMasterStates(), []);
  const allCities = useMemo(() => getAllMasterCities(), []);

  // Default state selection to user's state or Maharashtra
  const [selectedState, setSelectedState] = useState<string>("Maharashtra");

  useEffect(() => {
    if (userLocation?.state && allStates.includes(userLocation.state)) {
      setSelectedState(userLocation.state);
    }
  }, [userLocation?.state, allStates]);

  // Districts for selected state
  const stateDistricts = useMemo(() => {
    return getDistrictsForState(selectedState);
  }, [selectedState]);

  // Global search filtering across ALL ~700 cities in master JSON
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allCities.filter(
      (item) =>
        item.city.toLowerCase().includes(q) ||
        item.state.toLowerCase().includes(q)
    );
  }, [searchQuery, allCities]);

  if (!isInitialized || !isModalOpen) {
    return null;
  }

  const handleCitySelect = (city: string, state: string) => {
    setManualCity(city, state);
  };

  const handleSkip = () => {
    openLocationModal(2);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-[2px] transition-opacity">
      <div
        className="w-full max-w-[480px] bg-white rounded-2xl overflow-hidden flex flex-col max-h-[90vh] shadow-2xl animate-in fade-in zoom-in-95 duration-150 font-google-sans-flex"
        role="dialog"
        aria-modal="true"
      >
        {/* Header bar */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-[#02060C]">
              Select City
            </span>
          </div>
          {userLocation?.city && (
            <button
              type="button"
              onClick={closeLocationModal}
              className="p-1 rounded-full text-[#8E95A2] hover:text-[#02060C] hover:bg-[#F2F4F8] transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* ── STAGE 1: MANDATORY GPS REQUEST POPUP FIRST ── */}
        {modalStage === 1 && (
          <div className="p-6 pt-4 flex flex-col items-center text-center space-y-5">
            {/* Clean #7C933A location icon badge using map-pin-fill */}
            <div className="w-16 h-16 rounded-2xl bg-[#F4F6EE] text-[#7C933A] flex items-center justify-center">
              <MapPinFill className="w-8 h-8 text-[#7C933A]" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold text-[#02060C] leading-tight">
                Enable Location for Local Rates &amp; Traders
              </h2>
              <p className="text-xs sm:text-sm text-[#4B5262] font-medium leading-relaxed max-w-sm">
                Allow location access to view verified egg traders, suppliers, and daily rates in your exact city.
              </p>
            </div>

            {gpsError && (
              <div className="w-full bg-[#FFF4F2] text-[#D32F2F] text-xs p-3 rounded-xl flex items-start gap-2 text-left font-medium">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{gpsError}</span>
              </div>
            )}

            {/* Primary Action Button */}
            <div className="w-full space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => triggerGpsDetection()}
                disabled={isGpsResolving}
                className="w-full py-3.5 px-4 rounded-xl bg-[#7C933A] hover:bg-[#687C31] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {isGpsResolving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Resolving GPS Coordinates...</span>
                  </>
                ) : (
                  <>
                    <Navigation className="w-4 h-4 fill-current" />
                    <span>Allow GPS Location</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleSkip}
                disabled={isGpsResolving}
                className="w-full py-2 text-xs font-semibold text-[#697386] hover:text-[#121417] transition-colors cursor-pointer"
              >
                Skip for now
              </button>
            </div>
          </div>
        )}

        {/* ── STAGE 2: FALLBACK MASTER JSON CITY SELECTOR ── */}
        {modalStage === 2 && (
          <div className="flex flex-col flex-1 overflow-hidden p-4 sm:p-5 pt-3 space-y-3.5">
            {/* Top notice strip */}
            <div className="bg-[#F4F6EE] rounded-xl p-3 flex items-center justify-between gap-2.5">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#7C933A] shrink-0 mt-0.5" />
                <p className="text-[12px] text-[#4A5528] leading-snug font-medium">
                  GPS location is off or blocked. Please select your city below, or
                  retry GPS.
                </p>
              </div>
              <button
                type="button"
                onClick={() => triggerGpsDetection()}
                disabled={isGpsResolving}
                className="shrink-0 text-xs font-bold text-[#7C933A] hover:text-[#687C31] bg-white px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
              >
                {isGpsResolving ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <RotateCw className="w-3 h-3" />
                )}
                <span>Retry GPS</span>
              </button>
            </div>

            {/* Instant Search Bar */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4B5262]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across all Indian cities & districts..."
                className="w-full pl-10 pr-9 py-2.5 bg-[#F2F4F8] focus:bg-[#EAEFF5] rounded-xl text-xs sm:text-sm font-medium text-[#02060C] placeholder-[#4B5262] outline-none transition-all"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E95A2] hover:text-[#121417] p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* ── VIEW A: GLOBAL SEARCH RESULTS (When user types) ── */}
            {searchQuery.trim().length > 0 ? (
              <div className="flex-1 overflow-hidden flex flex-col space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-[#4B5262] px-1">
                  <span>Search Results</span>
                  <span>{searchResults.length} cities found</span>
                </div>
                <div className="overflow-y-auto max-h-[300px] rounded-xl bg-[#F2F4F8] divide-y divide-white/50 scrollbar-thin">
                  {searchResults.map((item) => {
                    const isSelected =
                      userLocation?.city?.toLowerCase() ===
                        item.city.toLowerCase() &&
                      userLocation?.state?.toLowerCase() ===
                        item.state.toLowerCase();

                    return (
                      <button
                        key={`${item.city}-${item.state}`}
                        type="button"
                        onClick={() => handleCitySelect(item.city, item.state)}
                        className={`w-full px-3.5 py-2.5 flex items-center justify-between text-left text-xs transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#F4F6EE] text-[#7C933A] font-bold"
                            : "hover:bg-white/80 text-[#02060C]"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <MapPinFill
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isSelected ? "text-[#7C933A]" : "text-[#4B5262]"
                            }`}
                          />
                          <span className="font-semibold text-[13px] truncate text-[#02060C]">
                            {item.city}
                          </span>
                        </div>
                        <span className="text-xs text-[#4B5262] font-medium shrink-0 pl-2">
                          {item.state}
                        </span>
                      </button>
                    );
                  })}

                  {searchResults.length === 0 && (
                    <div className="p-6 text-center text-xs text-[#4B5262] space-y-1">
                      <p className="font-bold text-[#02060C]">
                        No matching city found for &quot;{searchQuery}&quot;
                      </p>
                      <p className="font-medium">
                        Please check spelling or pick from the State directory below.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* ── VIEW B: 1-TAP POPULAR HUBS + TWO-STEP STATE ACCORDION ── */
              <div className="flex-1 overflow-y-auto space-y-3.5 pr-0.5 scrollbar-thin max-h-[340px]">
                {/* 1. Quick Row of Popular Poultry Hubs */}
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-[#4B5262]">
                    Popular Poultry Hubs &amp; Mandis
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_HUBS.map((hub) => {
                      const isSelected =
                        userLocation?.city?.toLowerCase() ===
                        hub.city.toLowerCase();

                      return (
                        <button
                          key={`${hub.city}-${hub.state}`}
                          type="button"
                          onClick={() => handleCitySelect(hub.city, hub.state)}
                          className={`text-xs px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-[#7C933A] text-white"
                              : "bg-[#F2F4F8] text-[#02060C] hover:bg-[#E2E6EC]"
                          }`}
                        >
                          {hub.displayName}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Two-Step State & City Directory (Mirroring Flutter App) */}
                <div className="space-y-2 pt-1 border-t border-[#F2F4F8]">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="state-select"
                      className="text-xs font-bold text-[#4B5262]"
                    >
                      Select State &amp; District
                    </label>
                    <span className="text-xs text-[#4B5262] font-medium">
                      {allStates.length} States / UTs
                    </span>
                  </div>

                  {/* State Dropdown Selector */}
                  <select
                    id="state-select"
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F2F4F8] rounded-xl text-xs font-semibold text-[#02060C] outline-none cursor-pointer"
                  >
                    {allStates.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  {/* Districts Grid for Selected State */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs text-[#4B5262] font-medium px-0.5">
                      <span>Districts in {selectedState}</span>
                      <span>{stateDistricts.length} available</span>
                    </div>

                    <div className="overflow-y-auto max-h-[160px] rounded-xl bg-[#F2F4F8] divide-y divide-white/50 scrollbar-thin">
                      {stateDistricts.map((district) => {
                        const isSelected =
                          userLocation?.city?.toLowerCase() ===
                            district.toLowerCase() &&
                          userLocation?.state?.toLowerCase() ===
                            selectedState.toLowerCase();

                        return (
                          <button
                            key={district}
                            type="button"
                            onClick={() =>
                              handleCitySelect(district, selectedState)
                            }
                            className={`w-full px-3 py-2 flex items-center justify-between text-left text-xs transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[#F4F6EE] text-[#7C933A] font-bold"
                                : "hover:bg-[#F8F9FA] text-[#121417]"
                            }`}
                          >
                            <span className="truncate">{district}</span>
                            {isSelected ? (
                              <Check className="w-3.5 h-3.5 text-[#7C933A]" />
                            ) : (
                              <ChevronRight className="w-3 h-3 text-[#8E95A2] opacity-60" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
