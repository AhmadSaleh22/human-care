"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import DonationForm from "@/components/DonationForm";
import LoadingSpinner from "@/components/common/LoadingSpinner";

function DonateFormWithParams() {
  const searchParams = useSearchParams();
  const camp = searchParams.get("camp") ?? "";
  return <DonationForm selectedCamp={camp} />;
}

export default function DonorDonatePage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <DonateFormWithParams />
    </Suspense>
  );
}
