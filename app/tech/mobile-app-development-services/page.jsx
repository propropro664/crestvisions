// "use client";

import ServiceHero from "@/components/service/ServiceHero";
import ServicesGrid from "@/components/service/ServiceGrid";
import ServiceBenefit from "@/components/service/ServiceBenefit";

import {
  mobileMngBnfDesc,
  mobileMngBnfTitle,
  mobileMngHeroDesc,
  mobileMngHeroImg,
  mobileMngHeroTitle,
  mobileMngServices,
  mobileMngServicesBenefits,
  mobileMngSrvDesc,
  mobileMngSrvTitle,
} from "@/db/agencyService";

export const metadata = {
  title: "Mobile App Development Services - Crest Visions",
  description:
    "Crest Visions offers mobile app development services in Dubai, UAE. Our mobile app development services include native iOS and Android app development, cross-platform app development, mobile app design, mobile app testing, and mobile app maintenance.",
  keywords: [
    "mobile app development services",
    "native iOS app development",
    "native Android app development",
    "cross-platform app development",
    "mobile app design",
    "mobile app testing",
    "mobile app maintenance",
    "Dubai mobile app development",
    "UAE mobile app development",
  ],
};

export default function page() {

  return (
    <>
      <ServiceHero
        title={mobileMngHeroTitle}
        description={mobileMngHeroDesc}
        img={mobileMngHeroImg}
      />

      <ServicesGrid
        title={mobileMngSrvTitle}
        description={mobileMngSrvDesc}
        services={mobileMngServices}
      />

      <ServiceBenefit
        title={mobileMngBnfTitle}
        description={mobileMngBnfDesc}
        benefits={mobileMngServicesBenefits}
      />
    </>
  )
};