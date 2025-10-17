// "use client";

import ServicesGrid from "@/components/service/ServiceGrid";
import ServiceHero from "@/components/service/ServiceHero";

import PHImg from '@/public/images/service-hero/hero-img-2.png';
import { auditAndAssuranceHeroDesc, auditAndAssuranceHeroImg, auditAndAssuranceHeroTitle, auditAndAssuranceServices, auditAndAssuranceSrvDesc, auditAndAssuranceSrvTitle } from "@/db/agencyService";

export const metadata = {
  title: "Audit & Assurance Services - Crest Visions",
  description: "Internal and external audit services offer distinct yet complementary benefits that enhance a company's financial integrity and operational efficiency.",
  keywords: [
    "Audit & Assurance Services",
    "Internal Audit Services",
    "External Audit Services",
    "Financial Integrity",
    "Operational Efficiency",
    "Audit & Assurance Services in Dubai",
    "Internal Audit Services in Dubai",
    "External Audit Services in Dubai",
    "Financial Integrity in Dubai",
    "Operational Efficiency in Dubai"
  ]
};

export default function page() {

  return (
    <>
      <ServiceHero
        title={auditAndAssuranceHeroTitle}
        description={auditAndAssuranceHeroDesc}
        img={auditAndAssuranceHeroImg}
      />

      <ServicesGrid
        title={auditAndAssuranceSrvTitle}
        description={auditAndAssuranceSrvDesc}
        services={auditAndAssuranceServices}
      />
    </>
  )
};