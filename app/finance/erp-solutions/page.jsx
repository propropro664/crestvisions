// "use client";

import Brand from "@/components/Brand";
import ServiceHero from "@/components/service/ServiceHero";
import ServicesGrid from "@/components/service/ServiceGrid";
import ServiceBenefit from "@/components/service/ServiceBenefit";

import {
  erpSolBnfTitle,
  erpBrands,
  erpSolBnfDesc,
  erpSolBrandDesc,
  erpSolHeroDesc,
  erpSolHeroImg,
  erpSolHeroTitle,
  erpSolServices,
  erpSolServicesBenefits,
  erpSolSrvDesc,
  erpSolSrvTitle
} from "@/db/agencyService";

export const metadata = {
  title: "ERP Solutions - Crest Visions",
  description:
    "Crest Visions offers comprehensive ERP solutions in UAE. Our ERP implementation services help streamline your business operations, improve data accuracy, and gain valuable insights into your business.",
  keywords: [
    "ERP solutions in Dubai",
    "ERP implementation services in Dubai",
    "ERP solutions in UAE",
    "ERP implementation services in UAE",
    "business operations",
    "data accuracy",
    "business insights"
  ]
};

export default function page() {

  return (
    <>
      <ServiceHero
        title={erpSolHeroTitle}
        description={erpSolHeroDesc}
        img={erpSolHeroImg}
      />

      <ServicesGrid
        title={erpSolSrvTitle}
        description={erpSolSrvDesc}
        services={erpSolServices}
      />

      <Brand
        description={erpSolBrandDesc}
        images={erpBrands}
      />

      <ServiceBenefit
        title={erpSolBnfTitle}
        description={erpSolBnfDesc}
        benefits={erpSolServicesBenefits}
      />
    </>
  )
};