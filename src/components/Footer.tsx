"use client";

import React from "react";
import Link from "next/link";
import { ChevronDown, ExternalLink } from "lucide-react";
import { useLocation } from "@/context/LocationContext";

export default function Footer() {
  const { openLocationModal } = useLocation();

  return (
    <footer className="w-full bg-[#F0F0F5] text-[#4B5262] border-t border-[#E5E8EB] mt-auto font-google-sans-flex">
      <div className="w-full max-w-[1280px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        {/* ── 5-COLUMN STRUCTURAL GRID (SWIGGY ARCHITECTURE) ── */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-10 pb-12">
          {/* Column 1: Brand & Identity */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <Link href="/" className="inline-flex items-center gap-3">
              {/* Prominent App / Top Bar Brand Green Rounded Icon */}
              <div className="w-12 h-12 rounded-2xl bg-[#7C933A] p-2 flex items-center justify-center shrink-0">
                <img
                  src="/indegg_app_logo.png"
                  alt="INDEGG"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                {/* Brand Name in Theme Color (#7C933A) */}
                <span className="text-2xl sm:text-3xl font-black text-[#7C933A] tracking-tight leading-none font-google-sans-flex">
                  INDEGG
                </span>
                {/* Tagline */}
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#4B5262] mt-1 font-google-sans-flex">
                  India&apos;s Poultry App
                </span>
              </div>
            </Link>

            {/* Copyright & Entity Info (Under Logo, Exactly Like Swiggy) */}
            <div className="pt-1 space-y-1 text-[#686b78] font-google-sans-flex">
              <p className="text-sm font-medium text-[#4B5262]">
                &copy; {new Date().getFullYear()} INDEGG
              </p>
              <div className="text-xs font-normal">
                <span>A commercial initiative of </span>
                <a
                  href="https://www.sulaaiinnovations.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#121417] hover:text-[#7C933A] transition-colors inline-flex items-center gap-0.5"
                >
                  <span>Sulaai Innovations</span>
                  <ExternalLink className="w-2.5 h-2.5 text-[#8E95A2]" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="space-y-3.5">
            <h4 className="text-base font-bold text-[#02060C] font-google-sans-flex">
              Company
            </h4>
            <ul className="space-y-3 text-[14px] sm:text-[15px] font-medium text-[#4B5262] font-google-sans-flex">
              <li>
                <Link href="/" className="hover:text-[#02060C] transition-colors">
                  About INDEGG
                </Link>
              </li>
              <li>
                <a
                  href="https://www.sulaaiinnovations.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#02060C] transition-colors inline-flex items-center gap-1"
                >
                  <span>Sulaai Innovations</span>
                  <ExternalLink className="w-3 h-3 text-[#8E95A2]" />
                </a>
              </li>
              <li>
                <Link href="/merchants" className="hover:text-[#02060C] transition-colors">
                  Verified Merchants
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-[#02060C] transition-colors">
                  Daily Mandi Rates
                </Link>
              </li>
              <li>
                <Link href="/merchants" className="hover:text-[#02060C] transition-colors">
                  Wholesale Mandi Traders
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Stacked Contact us & Legal (Exactly like Swiggy) */}
          <div className="space-y-6">
            {/* Upper: Contact us */}
            <div className="space-y-3.5">
              <h4 className="text-base font-bold text-[#02060C] font-google-sans-flex">
                Contact us
              </h4>
              <ul className="space-y-3 text-[14px] sm:text-[15px] font-medium text-[#4B5262] font-google-sans-flex">
                <li>
                  <a
                    href="mailto:admin.indegg@gmail.com"
                    className="hover:text-[#02060C] transition-colors"
                  >
                    Help &amp; Support
                  </a>
                </li>
                <li>
                  <Link href="/merchants" className="hover:text-[#02060C] transition-colors">
                    Partner With Us
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:admin.indegg@gmail.com"
                    className="hover:text-[#02060C] transition-colors"
                  >
                    Grievance Redressal
                  </a>
                </li>
              </ul>
            </div>

            {/* Lower: Legal */}
            <div className="space-y-3.5 pt-1">
              <h4 className="text-base font-bold text-[#02060C] font-google-sans-flex">
                Legal
              </h4>
              <ul className="space-y-3 text-[14px] sm:text-[15px] font-medium text-[#4B5262] font-google-sans-flex">
                <li>
                  <Link href="/terms" className="hover:text-[#02060C] transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#02060C] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/delete-account"
                    className="hover:text-[#02060C] transition-colors"
                  >
                    Account &amp; Data Deletion
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Available in: (Top Mandis + City Selector) */}
          <div className="space-y-3.5">
            <h4 className="text-base font-bold text-[#02060C] font-google-sans-flex">
              Available in:
            </h4>
            <ul className="space-y-2.5 text-[14px] sm:text-[15px] font-medium text-[#4B5262] font-google-sans-flex">
              <li>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => openLocationModal(2)}
                  className="hover:text-[#02060C] transition-colors text-left cursor-pointer"
                >
                  Namakkal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => openLocationModal(2)}
                  className="hover:text-[#02060C] transition-colors text-left cursor-pointer"
                >
                  Barwala
                </button>
              </li>
              <li>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => openLocationModal(2)}
                  className="hover:text-[#02060C] transition-colors text-left cursor-pointer"
                >
                  Mumbai &amp; Thane
                </button>
              </li>
              <li>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => openLocationModal(2)}
                  className="hover:text-[#02060C] transition-colors text-left cursor-pointer"
                >
                  Hyderabad
                </button>
              </li>
              <li>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => openLocationModal(2)}
                  className="hover:text-[#02060C] transition-colors text-left cursor-pointer"
                >
                  Delhi NCR
                </button>
              </li>
              <li>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => openLocationModal(2)}
                  className="hover:text-[#02060C] transition-colors text-left cursor-pointer"
                >
                  Bengaluru
                </button>
              </li>
            </ul>

            {/* City Selector Pill Button */}
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => openLocationModal(2)}
              className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#02060C] bg-white hover:bg-[#EAEFF5] transition-colors cursor-pointer font-google-sans-flex shadow-none"
            >
              <span>685 cities</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#686b78]" />
            </button>
          </div>

          {/* Column 5: Stacked Poultry Insights & Social Links (Swiggy Style) */}
          <div className="space-y-6">
            {/* Upper: Poultry Insights */}
            <div className="space-y-3.5">
              <h4 className="text-base font-bold text-[#02060C] font-google-sans-flex">
                Poultry Insights
              </h4>
              <ul className="space-y-3 text-[14px] sm:text-[15px] font-medium text-[#4B5262] font-google-sans-flex">
                <li>
                  <Link href="/" className="hover:text-[#02060C] transition-colors">
                    Daily NECC Egg Rates
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-[#02060C] transition-colors">
                    Today&apos;s Market Analysis
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-[#02060C] transition-colors">
                    Production Zone Rates
                  </Link>
                </li>
              </ul>
            </div>

            {/* Lower: Social Links */}
            <div className="space-y-3.5 pt-1">
              <h4 className="text-base font-bold text-[#02060C] font-google-sans-flex">
                Social Links
              </h4>
              <div className="flex items-center gap-3.5 text-[#4B5262]">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/sulaai-innovations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#02060C] transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.68 1.68 0 1 0 0 3.36 1.68 1.68 0 0 0 0-3.36Z" />
                  </svg>
                </a>
                {/* Instagram */}
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#02060C] transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                {/* Facebook */}
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#02060C] transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                {/* X (Twitter) */}
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#02060C] transition-colors"
                  aria-label="X (Twitter)"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                {/* WhatsApp */}
                <a
                  href="mailto:admin.indegg@gmail.com"
                  className="hover:text-[#02060C] transition-colors"
                  aria-label="Contact Support"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.861.174.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.42-.101.825zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.435 5.178L2 22l4.957-1.399C8.387 21.492 10.134 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── THIN HORIZONTAL DIVIDER LINE ── */}
        <div className="w-full border-t border-[#E2E4E8]" />

        {/* ── BOTTOM APP DOWNLOAD STRIP (Only Google Play Badge) ── */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-[#02060C] tracking-tight font-google-sans-flex">
              For better experience, download the INDEGG app now
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[#4B5262] font-google-sans-flex">
              Real-time mandi rate updates, advance projected rates, and verified trading network directly on your phone.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {/* Get it on Google Play Only */}
            <a
              href="https://egg-rate-backend.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-opacity hover:opacity-90 active:scale-95 cursor-pointer"
              title="Get it on Google Play"
            >
              <img
                src="/assets/google-play-badge.svg"
                alt="Get it on Google Play"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
