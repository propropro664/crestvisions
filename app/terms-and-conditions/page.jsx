// "use client";

import BulletPoints from "@/components/bulletPoints";
import Breadcrumb from "@/components/includes/Breadcrumb";
import { termsAndConditions } from "@/db/general";

export const metadata = {
  title: "Terms and Conditions - Crest Visions",
  description: "Review Crest Visions' terms and conditions governing the use of our website and services.",
  keywords: [
    "terms and conditions",
    "crest visions",
    "agreement",
    "website use",
    "services",
    "legal",
    "notice"
  ],
};

export default function page() {
  return (
    <>
      <Breadcrumb />

      <BulletPoints points={termsAndConditions} />
    </>
  )
};