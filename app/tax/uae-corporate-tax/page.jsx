// "use client";

import ServicesGrid from "@/components/service/ServiceGrid";
import ServiceHero from "@/components/service/ServiceHero";
import {
  uaeCorpTaxHeroDesc,
  uaeCorpTaxHeroImg,
  uaeCorpTaxHeroTitle,
  uaeCorpTaxServices,
  uaeCorpTaxSrvDesc,
  uaeCorpTaxSrvTitle
} from "@/db/agencyService";

export const metadata = {
  title: "UAE Corporate Tax Services - Crest Visions",
  description:
    "Crest Visions provides comprehensive UAE corporate tax services, including tax registration, tax return filing, and tax compliance. Our team of experts can help you navigate the complexities of UAE corporate tax and ensure you are in compliance with all relevant regulations.",
  keywords: [
    "uae corporate tax services",
    "tax registration in uae",
    "tax return filing in uae",
    "tax compliance in uae",
    "corporate tax services in uae"
  ]
};

export default function page() {
  return (
    <>
      <ServiceHero
        title={uaeCorpTaxHeroTitle}
        description={uaeCorpTaxHeroDesc}
        img={uaeCorpTaxHeroImg}
      />

      <ServicesGrid
        title={uaeCorpTaxSrvTitle}
        description={uaeCorpTaxSrvDesc}
        services={uaeCorpTaxServices}
      />
    </>
  )
};