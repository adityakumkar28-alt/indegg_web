import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and Conditions | INDEGG",
  description:
    "Official Terms and Conditions of Use for INDEGG (owned and operated by Sulaai Innovations). Rules governing live mandi rates, multi-shop limits, merchant storefronts, and B2B platform conduct.",
  alternates: {
    canonical: "https://indegg.com/terms",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-white min-h-screen py-8 sm:py-12 font-google-sans-flex">
      <div className="w-full max-w-[920px] mx-auto px-4 sm:px-8">
        {/* Legal Document Content */}
        <div className="space-y-6 text-[15px] sm:text-[16px] text-[#282c3f] font-normal leading-[1.8] font-google-sans-flex">
          {/* Statutory Preamble */}
          <p>
            This document is an electronic record in terms of Information Technology Act, 2000 and rules there under as applicable and the amended provisions pertaining to electronic records in various statutes as amended by the Information Technology Act, 2000. This document is published in accordance with the provisions of Rule 3 (1) of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 that require publishing the rules and regulations, privacy policy and Terms of Use for access or usage of www.indegg.com website and INDEGG application for mobile and handheld devices.
          </p>

          {/* Section 1 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              1. Terms of Use
            </h2>
            <p className="mb-4">
              These terms of use (the &quot;Terms of Use&quot;) govern your use of our website{" "}
              <a href="https://indegg.com" className="text-[#02060C] font-semibold hover:text-[#7C933A] transition-colors">
                www.indegg.com
              </a>{" "}
              (the &quot;Website&quot;) and our &quot;INDEGG – India&apos;s Poultry App&quot; application for mobile and handheld devices (the &quot;App&quot;). The Website and the App are jointly referred to as the &quot;Platform&quot;. Please read these Terms of Use carefully before you use the services. If you do not agree to these Terms of Use, you may not use the services on the Platform, and we request you to uninstall the App. By installing, downloading or even merely using the Platform, you shall be contracting with <strong className="text-[#02060C] font-bold">Sulaai Innovations</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;) and you signify your acceptance to these Terms of Use and other policies as posted on the Platform from time to time.
            </p>
            <p>
              The Platform is owned and operated by Sulaai Innovations, an enterprise incorporated under the laws of India, with corporate address accessible at{" "}
              <a
                href="https://www.sulaaiinnovations.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7C933A] font-semibold hover:underline"
              >
                www.sulaaiinnovations.com
              </a>. For the purpose of these Terms of Use, wherever the context so requires, &quot;you&quot;, &quot;user&quot;, &quot;merchant&quot;, or &quot;trader&quot; shall mean any natural or legal person who accesses the Platform or provides registration data during onboarding.
            </p>
          </div>

          {/* Section 2 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              2. Platform Architecture: Web Showcase vs. Mobile Application
            </h2>
            <p className="mb-4">
              The INDEGG ecosystem is intentionally engineered across two segregated, highly secure operational environments:
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(a) Companion Website (indegg.com):</strong> Designed as a publicly accessible, login-free web directory and wholesale rate discovery portal. The website allows public visitors, institutional buyers, and consumers to look up benchmark National Egg Coordination Committee (NECC) daily mandi prices, broiler rate indicators, and public merchant storefronts located at <code className="text-[#02060C] font-mono text-[14px]">indegg.com/@shopId</code>. The Website does not support merchant registrations, password logins, or internal balance sheets.
            </p>
            <p>
              <strong className="text-[#02060C] font-semibold">(b) Android Mobile Application:</strong> The operational command center for poultry businesses. Account registration via 10-digit mobile number, One-Time Password (OTP) verification, Multi-Shop Profile management, Know-Your-Customer (KYC) document submission, daily rate and stock broadcasting, Smart Bill Book digital invoicing, and permanent account deletion are executed strictly within the INDEGG Android app.
            </p>
          </div>

          {/* Section 3 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              3. Mandi Rates &amp; Critical Informational Disclaimer
            </h2>
            <p className="mb-4">
              All daily egg rates, wholesale city rates, broiler quotes, production center averages, advance trend projections, and 6-year historical graphs published on the Platform are compiled from industry trade bodies, regional wholesale poultry associations, and verified mandi correspondents. They are provided solely for general informational, tracking, and commercial benchmarking convenience.
            </p>
            <p className="mb-4">
              <strong className="text-[#02060C] font-bold">Explicit Non-Broker Status:</strong> Sulaai Innovations and INDEGG are strictly a technology service provider and neutral information aggregator. Neither Sulaai Innovations nor INDEGG acts as a commodity broker, commission agent (Dalal/Aadtiya), distributor, trader, or financial escrow agent.
            </p>
            <p>
              We are not a party to, nor do we control, supervise, or guarantee any physical poultry trade, egg crate sale, broiler truckload delivery, price negotiation, or financial settlement made between users of the Platform. All quality checks, transit damage allowances, weight measurements, and payment credit terms are strictly bilateral between the independent buyer and seller. Sulaai Innovations disclaims any liability for commercial defaults, delayed payments, product spoilage, or market price volatility.
            </p>
          </div>

          {/* Section 4 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              4. User Eligibility, Phone Verification &amp; Security
            </h2>
            <p className="mb-4">
              Use of the Platform is available only to persons who can form legally binding contracts under the Indian Contract Act, 1872. Access to merchant capabilities requires verification using an active 10-digit Indian mobile number registered in the user&apos;s legal name or trade entity.
            </p>
            <p className="mb-4">
              Authentication is password-less and secured using a 6-digit cryptographic SMS OTP. Users agree not to share OTPs with third parties. To protect our network from automated scraping and denial-of-service attempts, INDEGG enforces strict anti-spam rate limits (including mandatory 60-second OTP cooldowns, per-hour thresholds, and IP-level screening). Any attempt to bypass security limits or reverse-engineer API endpoints will result in immediate termination of access.
            </p>
          </div>

          {/* Section 5 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              5. Multi-Shop Profile Policy (Mandatory Limits)
            </h2>
            <p className="mb-4">
              To prevent fraudulent listings, duplicate storefront spam, and artificial market flooding, INDEGG enforces a strict multi-shop ceiling across both client interfaces and backend databases:
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(a) The Verified Merchant Gate:</strong> Every newly registered user receives one primary shop profile. A user is strictly prevented from adding a second, third, or additional shop profile until at least one of their existing profiles has undergone official KYC review and received the &quot;Verified Merchant&quot; badge from Sulaai Innovations administrators.
            </p>
            <p className="mb-4">
              <strong className="text-[#02060C] font-semibold">(b) Absolute 7-Shop Ceiling:</strong> Even verified merchants are capped at an absolute maximum of 7 shop profiles per owner account. If an enterprise requires additional branches beyond 7, an existing unused profile must be permanently removed first.
            </p>
            <p>
              Circumventing these restrictions via synthetic identities, disposable numbers, or unauthorized secondary registrations constitutes a material breach and will lead to the instant suspension of all linked storefronts.
            </p>
          </div>

          {/* Section 6 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              6. Verified Merchant Storefronts (@shopId) &amp; Commercial Conduct
            </h2>
            <p className="mb-4">
              Merchants who broadcast daily egg or broiler rates, stock counts, and business profiles on INDEGG agree to adhere to authentic B2B commercial conduct:
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(a) Genuine Market Information:</strong> Merchants shall not broadcast fictitious, predatory, or misleading commodity prices intended to disrupt or manipulate local wholesale mandis.
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(b) Document Authenticity:</strong> All business proofs submitted for verification (such as FSSAI registrations, MSME Udyam certificates, trade licenses, or GSTIN certificates) must be genuine, valid, and unaltered.
            </p>
            <p>
              <strong className="text-[#02060C] font-semibold">(c) Revocation of Verification:</strong> Sulaai Innovations reserves the unilateral right to strip the &quot;Verified Merchant&quot; badge, disable public web visibility (<code className="text-[#02060C] font-mono text-[14px]">@shopId</code>), or ban storefronts upon receiving credible documentation of trade defaults, bad-faith payment refusal, or fraudulent representations.
            </p>
          </div>

          {/* Section 7 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              7. Smart Bill Book &amp; Digital Invoicing
            </h2>
            <p className="mb-4">
              The Smart Bill Book feature in the INDEGG mobile app is an automated digital ledger and billing calculator provided to assist merchants in managing daily customer sales, egg tray counts, and credit balances.
            </p>
            <p className="mb-3">
              The merchant retains sole responsibility for verifying unit prices, total egg quantities, tare weights, transportation charges, and applicable Goods and Services Tax (GST) calculations on all invoices generated.
            </p>
            <p>
              INDEGG does not collect taxes on behalf of users, does not file tax returns, and does not hold customer funds in escrow. All monetary payments and banking transactions are concluded directly between buyers and merchants outside the Platform.
            </p>
          </div>

          {/* Section 8 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              8. Advertisements, District Sponsorships &amp; Subscriptions
            </h2>
            <p className="mb-4">
              The Platform displays third-party programmatic advertisements (served via Google AdSense and Google AdMob) as well as direct regional District Sponsorship banners.
            </p>
            <p className="mb-3">
              Regional district sponsorships booked by poultry equipment brands, feed manufacturers, or hatcheries are activated for agreed calendar durations and are non-refundable once approved and published.
            </p>
            <p>
              If a merchant voluntarily requests the permanent deletion of their account while an active district sponsorship or verified listing is ongoing, the sponsorship will be terminated immediately upon account closure without any entitlement to prorated refunds.
            </p>
          </div>

          {/* Section 9 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              9. Proprietary Intellectual Property Rights
            </h2>
            <p className="mb-4">
              All content and materials presented on the Platform — including but not limited to the brand name &quot;INDEGG&quot;, the tagline &quot;India&apos;s Poultry App&quot;, the distinctive egg logomark, graphics, visual layout, software code, algorithms, compilation of historical price databases, and analytical tools — are the exclusive intellectual property of Sulaai Innovations and are protected under Indian copyright, trademark, and database protection laws.
            </p>
            <p>
              Users may not copy, extract, crawl, scrape, reverse-engineer, republish, or create derivative works from the Platform or its underlying databases without the prior written consent of Sulaai Innovations.
            </p>
          </div>

          {/* Section 10 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              10. Limitation of Liability
            </h2>
            <p className="mb-4">
              To the fullest extent permitted by applicable law, in no event shall Sulaai Innovations, its directors, employees, or partners be liable to you or any third party for any indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profits, loss of poultry stock, livestock disease outbreaks, transport breakdown costs, or loss of business reputation arising from your use of the Platform or reliance on displayed rates.
            </p>
            <p>
              The Platform is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of any kind, whether express or implied.
            </p>
          </div>

          {/* Section 11 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              11. Governing Law &amp; Exclusive Jurisdiction
            </h2>
            <p className="mb-4">
              These Terms of Use shall be governed by, interpreted, and construed in accordance with the laws of the Republic of India.
            </p>
            <p>
              Any dispute, controversy, or claim arising out of or relating to these Terms of Use, their breach, or the use of the Platform shall be subject to the exclusive jurisdiction of the competent courts situated in Thane / Mumbai, Maharashtra, India.
            </p>
          </div>

          {/* Section 12 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              12. Grievance Officer &amp; Legal Notices
            </h2>
            <p className="mb-3">
              In accordance with Information Technology Act 2000 and the Intermediary Guidelines Rules 2021, the name and contact details of the Grievance Officer are set forth below:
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
                <strong className="text-[#02060C] font-semibold">Jurisdiction:</strong> Thane / Mumbai, Maharashtra, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
