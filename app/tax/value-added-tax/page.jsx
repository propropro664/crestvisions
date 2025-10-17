// "use client";

import ServicesGrid from "@/components/service/ServiceGrid";
import ServiceHero from "@/components/service/ServiceHero";
import {
  vatHeroDesc,
  vatHeroImg,
  vatHeroTitle,
  vatServices,
  vatSrvDesc,
  vatSrvTitle
} from "@/db/agencyService";

export const metadata = {
  title: "Value Added Tax (VAT) Services - Crest Visions",
  description:
    "Crest Visions offers VAT services in UAE. Our VAT experts help businesses with VAT registration, VAT return filing, VAT audits, VAT appeals, and VAT training. We also provide VAT consulting services to help businesses comply with VAT laws and regulations in the UAE.",
  keywords: [
    "VAT services in UAE",
    "VAT registration",
    "VAT return filing",
    "VAT audits",
    "VAT appeals",
    "VAT training",
    "VAT consulting services",
    "VAT laws and regulations in UAE"
  ]
};

export default function page() {
  return (
    <>
      <ServiceHero
        title={vatHeroTitle}
        description={vatHeroDesc}
        img={vatHeroImg}
      />

      <ServicesGrid
        title={vatSrvTitle}
        description={vatSrvDesc}
        services={vatServices}
      />
    </>
  )
};