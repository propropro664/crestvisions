// "use client";

import ServiceHero from "@/components/service/ServiceHero";
import ServicesGrid from "@/components/service/ServiceGrid";

import {
  gglAdsHeroDesc,
  gglAdsHeroImg,
  gglAdsHeroTitle,
  gglAdsServices,
  gglAdsSrvDesc,
  gglAdsSrvTitle
} from "@/db/agencyService";

export const metadata = {
  title: "Google Ads PPC Services - Crest Visions",
  description: "Maximize your brand's visibility and drive high-quality traffic with Crest Visions' expert Google Ads and PPC strategies. Boost ROI with expertly crafted PPC campaigns designed to generate leads and increase conversions effectively.",
  keywords: [
    "Google Ads services",
    "PPC services",
    "Google Ads strategies",
    "PPC campaigns",
    "high-quality traffic",
    "boost ROI",
    "lead generation",
    "increase conversions",
    "brand visibility",
    "result-driven strategies"
  ]
};

export default function page() {

  return (
    <>
      <ServiceHero
        title={gglAdsHeroTitle}
        description={gglAdsHeroDesc}
        img={gglAdsHeroImg}
      />

      <ServicesGrid
        title={gglAdsSrvTitle}
        description={gglAdsSrvDesc}
        services={gglAdsServices}
      />
    </>
  )
};