"use client";

import React from "react";
import { ComputedRateCity } from "@/lib/types";

interface RateCardProps {
  item: ComputedRateCity;
}

export default function RateCard({ item }: RateCardProps) {
  const isUp = item.delta > 0;
  const isDown = item.delta < 0;

  return (
    <div className="w-full bg-[#FFFFFF] border-b border-[#F0F2F5] last:border-b-0 hover:bg-[#F8F9FA] transition-colors font-google-sans-flex">
      {/* ── DESKTOP FINANCIAL ROW (12 Columns) ── */}
      <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 items-center">
        {/* Mandi / Center (Cols 1-4) */}
        <div className="col-span-4 min-w-0">
          <h3 className="text-sm sm:text-base font-bold text-[#02060C] truncate leading-tight font-google-sans-flex">
            {item.city}
          </h3>
          <p className="text-xs text-[#4B5262] font-medium truncate mt-0.5 font-google-sans-flex">
            {item.state}
          </p>
        </div>

        {/* 100 Eggs Rate (Cols 5-7) */}
        <div className="col-span-3 text-right">
          <span className="text-lg font-bold text-[#02060C] tracking-tight font-google-sans-flex">
            ₹{item.todayRate}
          </span>
          <span className="text-[11px] text-[#4B5262] font-medium block font-google-sans-flex">per 100 eggs</span>
        </div>

        {/* 24h Variance (Cols 8-9) */}
        <div className="col-span-2 flex justify-center">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold font-google-sans-flex ${
              isUp
                ? "bg-[#F4F6EE] text-[#63772D]"
                : isDown
                ? "bg-[#FFF4F2] text-[#D32F2F]"
                : "bg-[#F0F2F5] text-[#4B5262]"
            }`}
          >
            {isUp ? `+₹${item.delta}` : isDown ? `-₹${Math.abs(item.delta)}` : "₹0"}
          </span>
        </div>

        {/* Tray Rate (Cols 10-11) */}
        <div className="col-span-2 text-right">
          <span className="text-sm font-semibold text-[#02060C] tracking-tight font-google-sans-flex">
            ₹{item.trayRate.toFixed(2)}
          </span>
          <span className="text-[11px] text-[#4B5262] font-medium block font-google-sans-flex">tray (30 pcs)</span>
        </div>

        {/* Piece Rate (Col 12) */}
        <div className="col-span-1 text-right">
          <span className="text-sm font-semibold text-[#02060C] tracking-tight font-google-sans-flex">
            ₹{item.pieceRate.toFixed(2)}
          </span>
          <span className="text-[11px] text-[#4B5262] font-medium block font-google-sans-flex">per piece</span>
        </div>
      </div>

      {/* ── MOBILE ROW ── */}
      <div className="md:hidden p-4 space-y-3 font-google-sans-flex">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-[#02060C] truncate leading-tight font-google-sans-flex">
              {item.city}
            </h3>
            <p className="text-xs text-[#4B5262] font-medium truncate font-google-sans-flex">
              {item.state}
            </p>
          </div>

          <div className="text-right shrink-0">
            <div className="flex items-center justify-end gap-1.5">
              <span className="text-lg font-bold text-[#02060C] tracking-tight font-google-sans-flex">
                ₹{item.todayRate}
              </span>
              <span
                className={`px-1.5 py-0.5 rounded text-[11px] font-semibold font-google-sans-flex ${
                  isUp
                    ? "bg-[#F4F6EE] text-[#63772D]"
                    : isDown
                    ? "bg-[#FFF4F2] text-[#D32F2F]"
                    : "bg-[#F0F2F5] text-[#4B5262]"
                }`}
              >
                {isUp ? `+₹${item.delta}` : isDown ? `-₹${Math.abs(item.delta)}` : "₹0"}
              </span>
            </div>
            <span className="text-[10px] text-[#4B5262] font-medium font-google-sans-flex">Per 100 Eggs</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2.5 border-t border-[#F0F2F5] text-xs">
          <span className="text-[#4B5262] font-medium font-google-sans-flex">
            Tray (30):{" "}
            <strong className="font-semibold text-[#02060C] tracking-tight font-google-sans-flex">
              ₹{item.trayRate.toFixed(2)}
            </strong>
          </span>
          <span className="text-[#4B5262] font-medium font-google-sans-flex">
            Piece:{" "}
            <strong className="font-semibold text-[#02060C] tracking-tight font-google-sans-flex">
              ₹{item.pieceRate.toFixed(2)}
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
}
