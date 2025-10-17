// "use client";

import ServiceHero from "@/components/service/ServiceHero";
import ServicesGrid from "@/components/service/ServiceGrid";

import {
  sclMdaHeroDesc,
  sclMdaHeroImg,
  sclMdaHeroTitle,
  sclMdaServices,
  sclMdaSrvDesc,
  sclMdaSrvTitle
} from "@/db/agencyService";

export const metadata = {
  title: "Social Media Management Services - Crest Visions",
  description:
    "Crest Visions provides expert social media management services in UAE. Our social media services include content creation, social media advertising, social media management, social media analytics, and social media training. We also provide social media consulting services to help businesses develop and implement effective social media strategies. Contact us today to learn more about our social media services.",
  keywords: [
    "social media management services",
    "social media services uae",
    "content creation",
    "social media advertising",
    "social media management",
    "social media analytics",
    "social media training",
    "social media consulting services"
  ]
};

export default function page() {

  return (
    <>
      <ServiceHero
        title={sclMdaHeroTitle}
        description={sclMdaHeroDesc}
        img={sclMdaHeroImg}
      />

      <ServicesGrid
        title={sclMdaSrvTitle}
        description={sclMdaSrvDesc}
        services={sclMdaServices}
      />
    </>
  )
};