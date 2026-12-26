import React from "react";
import { fetchRates, fetchActiveBanners, computeRateStats } from "@/lib/api";
import HomeClientView from "@/components/HomeClientView";

export const revalidate = 60;

export default async function HomePage() {
  const [ratesRes, banners] = await Promise.all([
    fetchRates(),
    fetchActiveBanners("Thane"),
  ]);

  const { computedList, states, analysis } = computeRateStats(
    ratesRes.data || []
  );

  return (
    <HomeClientView
      slides={banners}
      initialRates={computedList}
      dateStr={ratesRes.date}
      states={states}
      analysis={analysis}
    />
  );
}
