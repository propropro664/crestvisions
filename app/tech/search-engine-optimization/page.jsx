// "use client";

import ServiceHero from "@/components/service/ServiceHero";
import ServicesGrid from "@/components/service/ServiceGrid";

import {
  seoHeroDesc,
  seoHeroImg,
  seoHeroTitle,
  seoServices,
  seoSrvDesc,
  seoSrvTitle
} from "@/db/agencyService";

export const metadata = {
  title: "Search Engine Optimization (SEO) Services - Crest Visions",
  description:
    "Crest Visions offers SEO services in UAE. Our SEO experts help businesses with SEO audits, keyword research, on-page SEO, link building, SEO content writing, and technical SEO. We also provide SEO consulting services to help businesses improve their online visibility and drive more traffic to their website.",
  keywords: [
    "SEO services in UAE",
    "SEO audit",
    "keyword research",
    "on-page SEO",
    "link building",
    "SEO content writing",
    "technical SEO",
    "SEO consulting services",
    "online visibility",
    "website traffic"
  ]
};

export default function page() {

  return (
    <>
      <ServiceHero
        title={seoHeroTitle}
        description={seoHeroDesc}
        img={seoHeroImg}
      />

      <ServicesGrid
        title={seoSrvTitle}
        description={seoSrvDesc}
        services={seoServices}
      />
    </>
  )
};