// "use client";

import ServicesGrid from "@/components/service/ServiceGrid";
import ServiceHero from "@/components/service/ServiceHero";
import {
  excTaxHeroDesc,
  excTaxHeroImg,
  excTaxHeroTitle,
  excTaxServices,
  excTaxSrvDesc,
  excTaxSrvTitle,
} from "@/db/agencyService";

export const metadata = {
  title: 'Excise Tax Services - Crest Visions',
  description:
    'Crest Visions offers excise tax services in UAE. Our excise tax experts help businesses with excise tax registration, excise tax return filing, excise tax audits, excise tax appeals, and excise tax training. We also provide excise tax consulting services to help businesses comply with excise tax laws and regulations in the UAE.',
  keywords: [
    'excise tax services in uae',
    'excise tax registration',
    'excise tax return filing',
    'excise tax audits',
    'excise tax appeals',
    'excise tax training',
    'excise tax consulting services',
    'excise tax laws and regulations in uae'
  ]
};

export default function page() {
  return (
    <>
      <ServiceHero
        title={excTaxHeroTitle}
        description={excTaxHeroDesc}
        img={excTaxHeroImg}
      />

      <ServicesGrid
        title={excTaxSrvTitle}
        description={excTaxSrvDesc}
        services={excTaxServices}
      />
    </>
  )
};