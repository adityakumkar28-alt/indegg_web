"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { BannerSlide } from "@/lib/types";
import { isCloudinaryUrl, optimizeCloudinaryUrl } from "@/lib/cloudinary";
import { ChevronLeft, ChevronRight, Store, ArrowRight, ShieldCheck } from "lucide-react";

interface AdBannerSliderProps {
  slides: BannerSlide[];
  city?: string;
  onOpenAppModal?: (feature?: string) => void;
}

export default function AdBannerSlider({
  slides,
  city,
  onOpenAppModal,
}: AdBannerSliderProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  // Reset to 0 when slides change (e.g., when city changes)
  useEffect(() => {
    setCurrentIndex(0);
  }, [slides]);

  const total = slides ? slides.length : 0;

  const goToNext = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-scroll timer (7s, matching commercial broadcast cycle)
  useEffect(() => {
    if (total <= 1 || isPaused) return;
    const interval = setInterval(() => {
      goToNext();
    }, 7000);
    return () => clearInterval(interval);
  }, [total, isPaused, goToNext]);

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      goToNext();
    } else if (distance < -50) {
      goToPrev();
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  // ── ZERO CROSS-CITY LEAKAGE: COMMERCIAL DISTRICT BILLBOARD FALLBACK ──
  if (!slides || slides.length === 0) {
    const activeCity = city || "Your City";
    return (
      <div className="w-full rounded-2xl overflow-hidden bg-[#F2F4F8] select-none font-google-sans-flex">
        <div className="relative w-full aspect-[16/9] lg:aspect-[21/9] p-5 sm:p-7 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-[#63772D] bg-[#F4F6EE] px-2.5 py-1 rounded-lg">
                District Billboard &bull; {activeCity}
              </span>
            </div>

            <h3 className="text-base sm:text-xl font-extrabold text-[#02060C] tracking-tight leading-snug">
              Promote Your Poultry Business in {activeCity}
            </h3>

            <p className="text-xs sm:text-sm text-[#4B5262] font-medium leading-relaxed line-clamp-2 sm:line-clamp-3">
              Directly reach certified egg traders, feed dealers, and mandi buyers in {activeCity}. Book this district slot via INDEGG.
            </p>
          </div>

          <div className="pt-2">
            {onOpenAppModal ? (
              <button
                type="button"
                onClick={() =>
                  onOpenAppModal(`District Sponsorship: ${activeCity}`)
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7C933A] hover:bg-[#687C2E] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Book District Slot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <a
                href="#download-app"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7C933A] hover:bg-[#687C2E] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Book District Slot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden bg-[#F2F4F8] group select-none font-google-sans-flex"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* ── STRICT LANDSCAPE COMMERCIAL VIEWPORT (16/9 lg:21/9) ── */}
      <div className="relative w-full aspect-[16/9] lg:aspect-[21/9] overflow-hidden bg-[#121417]">
        {slides.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id || idx}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive
                  ? "opacity-100 z-10 pointer-events-auto"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Link
                href={
                  slide.shopId
                    ? `/@${slide.shopId}`
                    : slide.linkUrl || "/merchants"
                }
                target={slide.linkUrl && !slide.shopId ? "_blank" : undefined}
                rel={
                  slide.linkUrl && !slide.shopId
                    ? "noopener noreferrer"
                    : undefined
                }
                className="block w-full h-full relative cursor-pointer"
              >
                {/* Banner Image - Cloudinary f_auto,q_auto,w_1200 + direct edge CDN */}
                <Image
                  src={optimizeCloudinaryUrl(slide.imageUrl, "banner")}
                  alt={slide.title || "Commercial Banner"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className="object-cover object-center"
                  priority={idx === 0}
                  unoptimized={isCloudinaryUrl(slide.imageUrl)}
                />

                {/* Subtle top vignette */}
                <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />

                {/* Bottom Gradient Overlay for High Contrast Typography */}
                <div className="absolute inset-x-0 bottom-0 h-28 sm:h-32 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-4 sm:p-5 pointer-events-none">
                  {/* Badge & Location Row */}
                  <div className="flex items-center gap-2 mb-1">
                    {slide.badge && (
                      <span className="backdrop-blur-md bg-black/40 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                        {slide.badge}
                      </span>
                    )}
                    {slide.subtitle && (
                      <span className="text-white/90 text-xs font-medium truncate">
                        {slide.subtitle}
                      </span>
                    )}
                  </div>

                  {/* Title & Action */}
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-white font-extrabold text-base sm:text-xl leading-tight truncate">
                        {slide.title}
                      </h3>
                    </div>

                    {slide.shopId && (
                      <div className="shrink-0 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7C933A] text-white text-xs font-bold transition-colors">
                        <Store className="w-3.5 h-3.5" />
                        <span>Visit Store</span>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* ── MINIMAL CONTROLS (Zero Bouncy Hover) ── */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              goToPrev();
            }}
            aria-label="Previous slide"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md text-white flex items-center justify-center opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              goToNext();
            }}
            aria-label="Next slide"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md text-white flex items-center justify-center opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* ── EXPANDING ACTIVE PILL INDICATORS ── */}
      {total > 1 && (
        <div className="absolute bottom-2.5 inset-x-0 z-20 flex items-center justify-center gap-1.5 pointer-events-none">
          {slides.map((_, dotIdx) => {
            const isActive = dotIdx === currentIndex;
            return (
              <button
                key={dotIdx}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentIndex(dotIdx);
                }}
                aria-label={`Go to slide ${dotIdx + 1}`}
                className={`pointer-events-auto h-1 transition-all duration-200 rounded-full cursor-pointer ${
                  isActive
                    ? "w-5 bg-[#7C933A]"
                    : "w-1.5 bg-white/60 hover:bg-white"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
