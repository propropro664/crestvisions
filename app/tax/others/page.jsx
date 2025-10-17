// "use client";

import ServicesGrid from "@/components/service/ServiceGrid";
import ServiceHero from "@/components/service/ServiceHero";
import {
  otherTaxHeroDesc,
  otherTaxHeroImg,
  otherTaxHeroTitle,
  otherTaxServices,
  otherTaxSrvDesc,
  otherTaxSrvTitle,
} from "@/db/agencyService";

export const metadata = {
  title: "Other Tax Services - Crest Visions",
  description:
    "Crest Visions offers other tax services, including tax compliance, tax registration, tax return filing, and tax consulting services. Our team of experts can help you navigate the complexities of UAE taxes and ensure you are in compliance with all relevant regulations.",
  keywords: [
    "other tax services in uae",
    "tax compliance in uae",
    "tax registration in uae",
    "tax return filing in uae",
    "tax consulting services in uae"
  ]
};

export default function page() {
  return (
    <>
      <ServiceHero
        title={otherTaxHeroTitle}
        description={otherTaxHeroDesc}
        img={otherTaxHeroImg}
      />

      <ServicesGrid
        title={otherTaxSrvTitle}
        description={otherTaxSrvDesc}
        services={otherTaxServices}
      />
    </>
  )
};