// "use client";

import ServiceHero from "@/components/service/ServiceHero";
import ServicesGrid from "@/components/service/ServiceGrid";

import {
  dgtlBdgHeroDesc,
  dgtlBdgHeroImg,
  dgtlBdgHeroTitle,
  dgtlBdgServices,
  dgtlBdgSrvDesc,
  dgtlBdgSrvTitle,
} from "@/db/agencyService";

export const metadata = {
  title: "Digital Branding Services - Crest Visions",
  description:
    "Transform your brand's identity with Crest Visions' creative digital branding services. We offer captivating designs and strategic branding solutions to ensure a strong and recognizable brand presence.",
  keywords: [
    "digital branding services",
    "creative branding solutions",
    "brand identity transformation",
    "captivating designs",
    "strategic branding",
    "Crest Visions branding",
    "digital branding UAE"
  ],
};

export default function page() {

  return (
    <>
      <ServiceHero
        title={dgtlBdgHeroTitle}
        description={dgtlBdgHeroDesc}
        img={dgtlBdgHeroImg}
      />

      <ServicesGrid
        title={dgtlBdgSrvTitle}
        description={dgtlBdgSrvDesc}
        services={dgtlBdgServices}
      />
    </>
  )
};