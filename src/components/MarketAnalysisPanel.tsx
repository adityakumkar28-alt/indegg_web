"use client";

import React from "react";
import { MarketAnalysisData } from "@/lib/types";
import { TrendingUp, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";

interface MarketAnalysisPanelProps {
  analysis: MarketAnalysisData;
  date?: string;
}

export default function MarketAnalysisPanel({ analysis, date }: MarketAnalysisPanelProps) {
  if (!analysis || analysis.totalCities === 0) return null;

  return (
    <section className="w-full bg-[#F2F4F8] rounded-2xl p-6 sm:p-8 font-google-sans-flex">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-[#7C933A]" />
            <span className="text-xs sm:text-sm font-bold text-[#7C933A] font-google-sans-flex">
              Today&apos;s Mandi Summary
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#02060C] tracking-tight font-google-sans-flex">
            Market Analysis
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5262] font-medium mt-1 font-google-sans-flex">
            Summary of {analysis.totalCities} reporting mandis across India {date ? `• ${date}` : ""}
          </p>
        </div>

        <div className="bg-white px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold text-[#02060C] font-google-sans-flex">
          National Avg: <span className="font-bold text-[#7C933A] tracking-tight">₹{analysis.averageRate}</span> / 100
        </div>
      </div>

      {/* 3 Metric Columns (Flat White Cards inside Flat Gray Canvas - Tightly Tracked Clean Numbers) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Metric 1: Highest Benchmark */}
        <div className="bg-white rounded-xl p-5 flex items-center justify-between font-google-sans-flex">
          <div>
            <span className="text-xs font-bold text-[#4B5262] block font-google-sans-flex">
              Highest Rate
            </span>
            <span className="text-base sm:text-lg font-bold text-[#02060C] mt-1 block font-google-sans-flex">
              {analysis.highestCity?.city || "—"}
            </span>
            <span className="text-xs text-[#4B5262] font-medium font-google-sans-flex">
              {analysis.highestCity?.state || ""}
            </span>
          </div>
          <div className="text-right">
            <span className="text-2xl sm:text-3xl font-extrabold text-[#7C933A] tracking-tight block font-google-sans-flex">
              ₹{analysis.highestCity?.todayRate || 0}
            </span>
            <span className="text-xs text-[#4B5262] font-medium tracking-tight font-google-sans-flex">
              Tray: ₹{analysis.highestCity?.trayRate.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Metric 2: Lowest Benchmark */}
        <div className="bg-white rounded-xl p-5 flex items-center justify-between font-google-sans-flex">
          <div>
            <span className="text-xs font-bold text-[#4B5262] block font-google-sans-flex">
              Lowest Rate
            </span>
            <span className="text-base sm:text-lg font-bold text-[#02060C] mt-1 block font-google-sans-flex">
              {analysis.lowestCity?.city || "—"}
            </span>
            <span className="text-xs text-[#4B5262] font-medium font-google-sans-flex">
              {analysis.lowestCity?.state || ""}
            </span>
          </div>
          <div className="text-right">
            <span className="text-2xl sm:text-3xl font-extrabold text-[#02060C] tracking-tight block font-google-sans-flex">
              ₹{analysis.lowestCity?.todayRate || 0}
            </span>
            <span className="text-xs text-[#4B5262] font-medium tracking-tight font-google-sans-flex">
              Tray: ₹{analysis.lowestCity?.trayRate.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Metric 3: National Trend Distribution */}
        <div className="bg-white rounded-xl p-5 flex flex-col justify-between font-google-sans-flex">
          <span className="text-xs font-bold text-[#4B5262] font-google-sans-flex">
            Today&apos;s Price Movement
          </span>
          <div className="flex items-center justify-between mt-2 pt-1 font-google-sans-flex">
            <div>
              <div className="flex items-center gap-1">
                <ArrowUpRight className="w-4 h-4 text-[#63772D]" />
                <span className="text-xl sm:text-2xl font-bold text-[#63772D] tracking-tight font-google-sans-flex">
                  {analysis.trendUp}
                </span>
              </div>
              <span className="text-xs text-[#4B5262] font-medium font-google-sans-flex">Rose ({analysis.upPct}%)</span>
            </div>

            <div>
              <div className="flex items-center gap-1">
                <Minus className="w-4 h-4 text-[#02060C]" />
                <span className="text-xl sm:text-2xl font-bold text-[#02060C] tracking-tight font-google-sans-flex">
                  {analysis.trendSame}
                </span>
              </div>
              <span className="text-xs text-[#4B5262] font-medium font-google-sans-flex">Same ({analysis.samePct}%)</span>
            </div>

            <div>
              <div className="flex items-center gap-1">
                <ArrowDownRight className="w-4 h-4 text-[#D32F2F]" />
                <span className="text-xl sm:text-2xl font-bold text-[#D32F2F] tracking-tight font-google-sans-flex">
                  {analysis.trendDown}
                </span>
              </div>
              <span className="text-xs text-[#4B5262] font-medium font-google-sans-flex">Fell ({analysis.downPct}%)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
