import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LocationProvider } from "@/context/LocationContext";
import LocationGateModal from "@/components/LocationGateModal";

export const metadata: Metadata = {
  metadataBase: new URL("https://indegg.com"),
  title: {
    default: "INDEGG — Live NECC Egg Rates & Verified Poultry Merchants",
    template: "%s | INDEGG",
  },
  description:
    "Check live daily NECC egg rates across all India wholesale markets (100 eggs, 30 egg trays, per egg piece). Connect with verified poultry traders, wholesalers and retailers.",
  keywords: [
    "NECC egg rate today",
    "today egg rate",
    "poultry rate India",
    "egg wholesale market",
    "verified poultry merchants",
    "INDEGG",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://indegg.com",
    siteName: "INDEGG",
    title: "INDEGG — Live NECC Egg Rates & Verified Poultry Merchants",
    description:
      "Real-time daily NECC egg rates across Indian markets. Discover and connect directly with verified poultry merchants.",
  },
  twitter: {
    card: "summary_large_image",
    title: "INDEGG — Live NECC Egg Rates",
    description: "Real-time daily NECC egg rates & verified poultry merchant network.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body
        className="min-h-full flex flex-col bg-[#FFFFFF] text-[#121417] selection:bg-[#F4F6EE] selection:text-[#63772D]"
        suppressHydrationWarning
      >
        <LocationProvider>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
          <LocationGateModal />
        </LocationProvider>
      </body>
    </html>
  );
}
