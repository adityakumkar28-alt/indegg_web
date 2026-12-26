import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | INDEGG",
  description:
    "Official Privacy Policy of INDEGG (owned and operated by Sulaai Innovations). Details data handling, KYC confidentiality, DPDP Act 2023 compliance, and account deletion rules.",
  alternates: {
    canonical: "https://indegg.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen py-8 sm:py-12 font-google-sans-flex">
      <div className="w-full max-w-[920px] mx-auto px-4 sm:px-8">
        {/* Legal Document Content */}
        <div className="space-y-6 text-[15px] sm:text-[16px] text-[#282c3f] font-normal leading-[1.8] font-google-sans-flex">
          {/* Statutory Preamble */}
          <p>
            This Privacy Policy describes how <strong className="text-[#02060C] font-bold">Sulaai Innovations</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), headquartered in Maharashtra, India (corporate portal:{" "}
            <a
              href="https://www.sulaaiinnovations.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C933A] font-semibold hover:underline"
            >
              www.sulaaiinnovations.com
            </a>), collects, stores, uses, processes, encrypts, and handles personal data and merchant records through the website{" "}
            <a href="https://indegg.com" className="text-[#02060C] font-semibold hover:text-[#7C933A] transition-colors">
              www.indegg.com
            </a>{" "}
            and the &quot;INDEGG – India&apos;s Poultry App&quot; mobile application. This policy is formulated in strict compliance with the Digital Personal Data Protection Act, 2023 (DPDP Act), the Information Technology Act, 2000, the SPDI Rules, 2011, and the Google Play Store Developer Data Safety standards.
          </p>

          {/* Section 1 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              1. Operating Entity &amp; Core Principles
            </h2>
            <p className="mb-4">
              INDEGG is engineered and maintained by Sulaai Innovations to empower India&apos;s poultry and egg value chain. We operate under three non-negotiable principles:
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(a) Zero Selling of Data:</strong> We never sell, rent, or lease your personal mobile number, business identity, or khata transactions to marketing aggregators or third-party brokers.
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(b) Absolute KYC Confidentiality:</strong> Official verification documents uploaded by merchants (such as FSSAI licenses, MSME certificates, or GSTIN copies) are restricted solely to internal administrative compliance and are never revealed on public storefronts.
            </p>
            <p>
              <strong className="text-[#02060C] font-semibold">(c) Full User Autonomy:</strong> Users maintain unhindered rights to access, rectify, or permanently delete their account and associated trade profiles at any time directly through the mobile application.
            </p>
          </div>

          {/* Section 2 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              2. Scope: Companion Website vs. Mobile Application
            </h2>
            <p className="mb-4">
              To ensure optimum transparency and eliminate cybersecurity vulnerabilities, our data collection is segregated by platform scope:
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(a) Public Companion Website (indegg.com):</strong> The website serves as a public directory and live rate benchmark board. Browsing live rates and publicly published merchant storefronts at <code className="text-[#02060C] font-mono text-[14px]">indegg.com/@shopId</code> operates entirely without user login, password submission, or payment collection. The only OTP-verified web action is self-service account deletion at{" "}
              <Link
                href="/delete-account"
                className="text-[#7C933A] font-semibold hover:underline"
              >
                indegg.com/delete-account
              </Link>. Zero financial or private khata data is exposed on the web.
            </p>
            <p>
              <strong className="text-[#02060C] font-semibold">(b) Android Mobile Application:</strong> The operational mobile app handles authenticated user actions, including OTP verification, Multi-Shop Profile creation, KYC upload, private Smart Bill Book bookkeeping, and permanent account removal.
            </p>
          </div>

          {/* Section 3 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              3. Information We Collect
            </h2>
            <p className="mb-4">
              We collect only the essential information required to deliver reliable poultry mandi tools and verified B2B connectivity:
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(a) Account Registration Data:</strong> Full name and 10-digit Indian mobile number. Mobile numbers are authenticated via transactional 6-digit One-Time Passwords (OTPs) dispatched through telecom DLT gateways.
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(b) Public Storefront &amp; Business Profile:</strong> Shop business name, handle (<code className="text-[#02060C] font-mono text-[14px]">@shopId</code>), trade category (Wholesaler, Trader, Farmer, Retailer, Feed/Medicine Supplier), shop address, city, district, state, public WhatsApp contact, storefront images, and merchant-published daily egg/broiler rates and stock counts.
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(c) Verification (KYC) Records:</strong> Business registration documents (e.g., FSSAI, MSME Udyam, Trade License, or GSTIN) voluntarily uploaded by merchants seeking verified status.
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(d) Smart Bill Book &amp; Khata Entries:</strong> Customer names, phone numbers for invoice transmission, itemized egg tray sales, payment status, and ledger records saved by merchants inside their private account.
            </p>
            <p>
              <strong className="text-[#02060C] font-semibold">(e) Technical &amp; Diagnostic Data:</strong> Device model, operating system version, IP address (utilized for cryptographic rate limiting and fraud prevention), and Google Advertising ID (AAID) for ad serving.
            </p>
          </div>

          {/* Section 4 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              4. How We Use Collected Information
            </h2>
            <p className="mb-4">
              Information collected by Sulaai Innovations is deployed strictly for lawful operational and commercial purposes:
            </p>
            <p className="mb-3">
              (a) Broadcasting verified daily NECC mandi egg rates, regional broiler quotes, and multi-year market analytics.
            </p>
            <p className="mb-3">
              (b) Enabling verified merchant discovery on the web (<code className="text-[#02060C] font-mono text-[14px]">indegg.com/@shopId</code>) so prospective wholesale buyers can initiate contact directly via phone or WhatsApp.
            </p>
            <p className="mb-3">
              (c) Preventing automated spam, bot registration attacks, and OTP flooding through strict rate limits and IP security filters.
            </p>
            <p className="mb-3">
              (d) Enforcing multi-shop integrity rules (restricting unverified secondary profiles and capping maximum shops at 7).
            </p>
            <p>
              (e) Delivering essential transactional notifications, billing receipts, and service alerts.
            </p>
          </div>

          {/* Section 5 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              5. Merchant KYC Confidentiality Guarantee
            </h2>
            <p className="mb-4">
              All documents submitted for merchant verification are handled with utmost confidentiality. KYC records are stored in access-controlled environments and reviewed exclusively by authorized verification staff of Sulaai Innovations.
            </p>
            <p>
              KYC files are never published on the website, never shared with other platform merchants, and never monetized. Once a shop profile is reviewed and verified, documents are retained strictly for regulatory audit compliance.
            </p>
          </div>

          {/* Section 6 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              6. Cryptographic Security &amp; Data Storage
            </h2>
            <p className="mb-4">
              We apply state-of-the-art cryptographic controls to protect user data from unauthorized access, alteration, or disclosure:
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(a) Salted HMAC-SHA256 OTP Hashing:</strong> OTPs are never stored in raw text. They are hashed using salted cryptographic algorithms with short 5-minute time-to-live (TTL) limits.
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(b) AES-256-GCM Encryption at Rest:</strong> Private user records, ledger information, and KYC file identifiers are encrypted using 256-bit Advanced Encryption Standard in Galois/Counter Mode.
            </p>
            <p>
              <strong className="text-[#02060C] font-semibold">(c) TLS 1.3 in Transit:</strong> All communication between client apps, web browsers, and cloud servers is protected with Transport Layer Security (TLS 1.3) with forced HTTPS encryption.
            </p>
          </div>

          {/* Section 7 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              7. Third-Party Services &amp; Advertising
            </h2>
            <p className="mb-4">
              To keep live poultry mandi rates freely available to farmers and small merchants across India, INDEGG partners with trusted service providers:
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(a) Google AdMob &amp; Google AdSense:</strong> Programmatic advertisements are displayed within the app and website. Google may utilize cookies and device advertising identifiers (such as AAID) to serve relevant non-intrusive advertisements. Users can reset or opt out of personalized ads via Android system settings.
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(b) MSG91 SMS Gateway:</strong> Utilized strictly for delivering transactional OTPs and verification alerts via TRAI-registered Indian telecom headers.
            </p>
            <p>
              <strong className="text-[#02060C] font-semibold">(c) District Poultry Sponsors:</strong> Regional banners booked by verified feed or hatchery brands are static image placements and do not receive access to any user phone numbers or khata data.
            </p>
          </div>

          {/* Section 8: Dedicated Account Deletion Anchor */}
          <div id="account-deletion" className="pt-2 scroll-mt-14">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              8. Account &amp; Data Deletion Policy
            </h2>
            <p className="mb-4">
              In full compliance with Google Play Store User Data policies and the DPDP Act 2023, INDEGG provides complete self-service tools for account closure and data deletion:
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(a) In-App Self-Service Deletion:</strong> Users can permanently delete their entire account directly within the INDEGG mobile app by going to <strong className="text-[#02060C]">App Menu &gt; App Settings &gt; Delete Account</strong>, acknowledging the deletion terms, and confirming through a 6-digit SMS OTP.
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(b) Cascade Deletion:</strong> Upon verification, our backend permanently purges your user profile, all associated shop storefronts, public web URLs (<code className="text-[#02060C] font-mono text-[14px]">@shopId</code>), Smart Bill Book records, KYC files, and active badges from live databases.
            </p>
            <p className="mb-4">
              <strong className="text-[#02060C] font-semibold">(c) Self-Service Web Deletion &amp; Email Fallback:</strong> If you have already uninstalled the app, you can permanently delete your account online via OTP verification on our{" "}
              <Link
                href="/delete-account"
                className="text-[#7C933A] font-semibold hover:underline"
              >
                Account Deletion Portal (/delete-account)
              </Link>. If you have lost access to your registered SIM/device, email{" "}
              <a
                href="mailto:admin.indegg@gmail.com?subject=Account%20Deletion%20Request"
                className="text-[#7C933A] font-semibold hover:underline"
              >
                admin.indegg@gmail.com
              </a>{" "}
              from your registered contact. Assisted requests are processed within 7 business days.
            </p>
            <p>
              For complete details, please visit our dedicated{" "}
              <Link
                href="/account-deletion"
                className="text-[#7C933A] font-semibold hover:underline"
              >
                Account &amp; Data Deletion Policy Page
              </Link>.
            </p>
          </div>

          {/* Section 9 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              9. Data Retention &amp; Legal Exceptions
            </h2>
            <p className="mb-4">
              User information is retained only as long as an account is maintained active. When an account is deleted, operational records are destroyed immediately.
            </p>
            <p>
              Under Indian cyber security regulations (CERT-In directives) and financial laws, minimal anonymized security logs (e.g. deletion confirmation timestamps, audit request IDs, and security hash receipts) are preserved for statutory compliance and anti-fraud investigations.
            </p>
          </div>

          {/* Section 10 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              10. Children&apos;s Privacy (B2B Commercial Platform)
            </h2>
            <p className="mb-4">
              The Platform is designed strictly for adult commercial businesses, poultry farmers, and commodity traders. We do not knowingly collect personal information from individuals under 18 years of age. If we learn that personal data of a minor has been submitted, we will promptly purge the data from our records.
            </p>
          </div>

          {/* Section 11 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              11. Policy Amendments
            </h2>
            <p className="mb-4">
              We may update this Privacy Policy from time to time to reflect regulatory developments or product enhancements. The revised policy will be posted on this page with an updated timestamp. Continued use of the Platform signifies acceptance of the amended terms.
            </p>
          </div>

          {/* Section 12 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              12. Grievance Officer &amp; Privacy Contact
            </h2>
            <p className="mb-3">
              If you have any questions, concerns, or grievances regarding this Privacy Policy or your personal data, you may reach our designated Data Protection &amp; Grievance Redressal desk:
            </p>
            <div className="space-y-1.5 text-[15px] sm:text-[16px]">
              <p>
                <strong className="text-[#02060C] font-semibold">Entity:</strong> Sulaai Innovations
              </p>
              <p>
                <strong className="text-[#02060C] font-semibold">Email:</strong>{" "}
                <a
                  href="mailto:admin.indegg@gmail.com"
                  className="text-[#7C933A] font-semibold hover:underline"
                >
                  admin.indegg@gmail.com
                </a>
              </p>
              <p>
                <strong className="text-[#02060C] font-semibold">Corporate Portal:</strong>{" "}
                <a
                  href="https://www.sulaaiinnovations.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#7C933A] font-semibold hover:underline"
                >
                  www.sulaaiinnovations.com
                </a>
              </p>
              <p>
                <strong className="text-[#02060C] font-semibold">Jurisdiction:</strong> Thane / Mumbai Region, Maharashtra, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
