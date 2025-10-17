// "use client";

import BulletPoints from "@/components/bulletPoints";
import Breadcrumb from "@/components/includes/Breadcrumb";
import { privacyPolicy } from "@/db/general";

export const metadata = {
  title: "Privacy Policy - Crest Visions",
  description: "Crest Visions is committed to protecting your privacy. Learn more about our privacy policy and how we handle your personal information.",
  keywords: [
    "privacy policy",
    "crest visions",
    "data protection",
    "personal information",
    "user privacy"
  ],
};

export default function page() {
  return (
    <>
      <Breadcrumb />

      <BulletPoints points={privacyPolicy} />
    </>
  )
};