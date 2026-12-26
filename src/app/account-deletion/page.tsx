import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Account & Data Deletion Policy | INDEGG",
  description:
    "Official Account and Data Deletion Policy for INDEGG (Sulaai Innovations). Step-by-step instructions for in-app deletion, database purge cascade, and assisted web deletion requests.",
  alternates: {
    canonical: "https://indegg.com/account-deletion",
  },
};

export default function AccountDeletionPolicyPage() {
  return (
    <div className="bg-white min-h-screen py-8 sm:py-12 font-google-sans-flex">
      <div className="w-full max-w-[920px] mx-auto px-4 sm:px-8">
        {/* Self-Service Web Deletion CTA */}
        <div className="mb-8 rounded-2xl border border-[#DCE3C6] bg-[#F4F6EE] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-google-sans-flex">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C]">
              Delete Your Account Online (No App Needed)
            </h2>
            <p className="text-sm text-[#4B5262]">
              Verify your registered mobile number with a 6-digit SMS OTP to permanently delete your INDEGG account and linked shop data immediately.
            </p>
          </div>
          <Link
            href="/delete-account"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#7C933A] hover:bg-[#63772D] text-white text-sm font-bold whitespace-nowrap transition-colors shrink-0"
          >
            Go to Delete Account &rarr;
          </Link>
        </div>

        {/* Legal Document Content */}
        <div className="space-y-6 text-[15px] sm:text-[16px] text-[#282c3f] font-normal leading-[1.8] font-google-sans-flex">
          {/* Statutory Preamble */}
          <p>
            This Account and Data Deletion Policy outlines the procedures and protections provided by <strong className="text-[#02060C] font-bold">Sulaai Innovations</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) regarding the closure of user accounts and permanent erasure of business records on the &quot;INDEGG – India&apos;s Poultry App&quot; platform and website{" "}
            <a href="https://indegg.com" className="text-[#02060C] font-semibold hover:text-[#7C933A] transition-colors">
              www.indegg.com
            </a>. This policy is published in full compliance with the Google Play Developer Program Policies on User Data &amp; Account Deletion, the Digital Personal Data Protection Act, 2023 (DPDP Act), and the Information Technology Act, 2000.
          </p>

          {/* Section 1 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              1. User Autonomy &amp; Account Choices
            </h2>
            <p className="mb-4">
              We provide merchants, farmers, and traders total autonomy over their digital presence. Depending on your needs, you have three clear choices within the INDEGG mobile app:
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(a) Temporary Log Out (Non-Destructive):</strong> If you want to temporarily disconnect or switch handheld devices, open the app and tap <strong className="text-[#02060C]">App Menu &gt; Log Out</strong>. Logging out clears the local session tokens from your device. Your owner registration, verified shop storefronts (<code className="text-[#02060C] font-mono text-[14px]">@shopId</code>), and Smart Bill Book khata ledgers remain securely stored in the cloud. You can log back in at any time with your registered 10-digit mobile number and SMS OTP.
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">(b) Deleting a Single Shop Profile (Multi-Shop Users):</strong> Merchants operating multiple shop profiles can selectively delete an individual branch without closing their primary account. Navigate to <strong className="text-[#02060C]">App Menu &gt; Shop Profiles &gt; Manage &gt; Delete Shop Profile</strong>. The chosen shop profile and its public URL are permanently removed while your primary account and remaining branches stay active.
            </p>
            <p>
              <strong className="text-[#02060C] font-semibold">(c) Permanent Full Account Deletion:</strong> Irrevocably purges your entire owner identity, all linked shop profiles, public web storefronts, Smart Bill Book transactions, customer ledgers, and KYC files across our infrastructure.
            </p>
          </div>

          {/* Section 2 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              2. How to Delete Your Account (In-App Self-Service)
            </h2>
            <p className="mb-4">
              You can execute complete account deletion at any time directly through the INDEGG Android mobile application in 3 simple steps:
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">Step 1:</strong> Launch the INDEGG mobile application on your device. Open the side menu and select <strong className="text-[#02060C]">App Settings &gt; Delete Account</strong>.
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">Step 2:</strong> Review the permanent deletion disclosure. Confirm the mandatory acknowledgment checkboxes regarding the irreversible removal of your business profile, shop storefronts, and billing ledger, then tap <strong className="text-[#02060C]">&quot;Send OTP to Delete Account&quot;</strong>.
            </p>
            <p>
              <strong className="text-[#02060C] font-semibold">Step 3:</strong> Enter the 6-digit cryptographic security OTP delivered via SMS to your registered Indian mobile number and press <strong className="text-[#02060C]">&quot;Verify OTP &amp; Delete Permanently&quot;</strong>. Upon verification, the deletion cascade executes immediately.
            </p>
          </div>

          {/* Section 3 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              3. What Data Gets Permanently Deleted
            </h2>
            <p className="mb-4">
              When full account deletion is verified, our automated backend triggers an immediate database purge cascade that permanently destroys:
            </p>
            <p className="mb-2">
              • Primary User &amp; Owner Profile record associated with your mobile number.
            </p>
            <p className="mb-2">
              • All Shop Profiles and their corresponding public web storefronts (<code className="text-[#02060C] font-mono text-[14px]">indegg.com/@shopId</code>).
            </p>
            <p className="mb-2">
              • All Smart Bill Book records, customer contacts, digital invoices, and khata balance history.
            </p>
            <p className="mb-2">
              • All uploaded Know-Your-Customer (KYC) business proof files, certificates, and shop storefront photos.
            </p>
            <p className="mb-2">
              • All published merchant rate feeds, daily egg/broiler posts, and stock count records.
            </p>
            <p>
              • All active &quot;Verified Merchant&quot; badges and active district sponsorships (without refund or recovery rights).
            </p>
          </div>

          {/* Section 4 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              4. Self-Service Web Deletion &amp; Email Fallback (If App is Uninstalled)
            </h2>
            <p className="mb-3">
              If you have already uninstalled the INDEGG application or prefer using a browser, use our official{" "}
              <Link
                href="/delete-account"
                className="text-[#7C933A] font-semibold hover:underline"
              >
                Self-Service Account Deletion Portal (/delete-account)
              </Link>
              . Simply verify your registered 10-digit Indian mobile number via OTP, review your linked shop profiles, and confirm permanent deletion immediately.
            </p>
            <p className="mb-3">
              <strong className="text-[#02060C] font-semibold">Email Fallback (Lost SIM / Device Access):</strong> If you no longer have access to your registered mobile number, send an email to{" "}
              <a
                href="mailto:admin.indegg@gmail.com?subject=Account%20Deletion%20Request"
                className="text-[#7C933A] font-semibold hover:underline"
              >
                admin.indegg@gmail.com
              </a>{" "}
              with the subject line <strong className="text-[#02060C] font-semibold">&quot;Account Deletion Request&quot;</strong>, including your 10-digit registered mobile number and registered business shop name.
            </p>
            <p>
              Our verification team will confirm your ownership identity and execute the permanent purge of all associated records within seven (7) business days. An email confirmation will be dispatched once the deletion is finalized.
            </p>
          </div>

          {/* Section 5 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              5. Statutory Data Retention Exceptions
            </h2>
            <p className="mb-4">
              All live personal and business data is wiped upon completion of the deletion flow. In strict accordance with Indian cyber law regulations issued by the Indian Computer Emergency Response Team (CERT-In) and applicable tax legislation, we may retain strictly minimal, anonymized audit metadata (such as the timestamp of account closure, cryptographic deletion receipt hash, and system audit identifiers).
            </p>
            <p>
              These anonymized logs cannot be used to recreate your profile and are preserved exclusively for anti-fraud monitoring and statutory regulatory compliance.
            </p>
          </div>

          {/* Section 6 */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-[#02060C] mb-3">
              6. Grievance Redressal &amp; Support Contact
            </h2>
            <p className="mb-3">
              For any questions regarding your data safety, account status, or assistance with account deletion, please reach out to our dedicated support desk:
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

