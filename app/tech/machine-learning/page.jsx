// "use client";

import Brand from "@/components/Brand";
import ServiceHero from "@/components/service/ServiceHero";
import ServicesGrid from "@/components/service/ServiceGrid";
import ServiceBenefit from "@/components/service/ServiceBenefit";

import {
  mlSolBnfDesc,
  mlSolBnfTitle,
  mlSolHeroDesc,
  mlSolHeroImg,
  mlSolHeroTitle,
  mlSolServices,
  mlSolServicesBenefits,
  mlSolSrvDesc,
  mlSolSrvTitle
} from "@/db/agencyService";

export const metadata = {
  title: "Machine Learning Services - Crest Visions",
  description:
    "Crest Visions offers machine learning services in Dubai, UAE. Our machine learning services include custom machine learning, natural language processing, computer vision, predictive analytics, and more. Let us help you build a data-driven business with our machine learning services.",
  keywords: [
    "machine learning services in Dubai",
    "machine learning services in UAE",
    "custom machine learning",
    "natural language processing",
    "computer vision",
    "predictive analytics"
  ]
};

export default function page() {

  return (
    <>
      {/* <div className="ai-style-bg-color"> */}
        <ServiceHero
          title={mlSolHeroTitle}
          description={mlSolHeroDesc}
          img={mlSolHeroImg}
        />
      {/* </div> */}

      <ServicesGrid
        title={mlSolSrvTitle}
        description={mlSolSrvDesc}
        services={mlSolServices}
      />

      <ServiceBenefit
        title={mlSolBnfTitle}
        description={mlSolBnfDesc}
        benefits={mlSolServicesBenefits}
      />
    </>
  )
};