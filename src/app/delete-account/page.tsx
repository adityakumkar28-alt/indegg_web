import React from "react";
import type { Metadata } from "next";
import DeleteAccountFlow from "@/components/DeleteAccountFlow";

export const metadata: Metadata = {
  title: "Delete Account | INDEGG",
  description:
    "Self-service OTP-verified account and data deletion portal for INDEGG – India's Poultry App (Sulaai Innovations). Permanently delete your account without installing the app.",
  alternates: {
    canonical: "https://indegg.com/delete-account",
  },
};

export default function DeleteAccountPage() {
  return <DeleteAccountFlow />;
}
