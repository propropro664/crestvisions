// "use client";

import ContactCTA from "@/components/ContactCTA";
import ServiceBenefit from "@/components/service/ServiceBenefit";
import ServicesGrid from "@/components/service/ServiceGrid";
import ServiceHero from "@/components/service/ServiceHero";
import {
  bizAdvBnfDesc,
  bizAdvBnfTitle,
  bizAdvDesc,
  bizAdvServices,
  bizAdvServicesBenefits,
  bizAdvSrvDesc,
  bizAdvSrvTitle,
  bizAdvTitle,
  bizAdvHeroImg
} from "@/db/agencyService";

export const metadata = {
  title: "Business Advisory Services - Crest Visions",
  description: "Discover Crest Visions' expert business advisory services in the UAE. Our seasoned professionals provide strategic solutions to help your business thrive, optimize operations, and navigate complex challenges.",
  keywords: [
    "business advisory services UAE",
    "strategic business solutions",
    "UAE business consultants",
    "business growth strategies",
    "operation optimization",
    "UAE market consulting",
    "Crest Visions advisory",
    "business consultancy Dubai",
    "expert business guidance",
    "professional advisory services"
  ],
};


export default function page() {
  return (
    <>
      <ServiceHero
        title={bizAdvTitle}
        description={bizAdvDesc}
        img={bizAdvHeroImg}
      />

      <ServicesGrid
        title={bizAdvSrvTitle}
        description={bizAdvSrvDesc}
        services={bizAdvServices}
      />

      <ServiceBenefit
        title={bizAdvBnfTitle}
        description={bizAdvBnfDesc}
        benefits={bizAdvServicesBenefits}
      />

      <ContactCTA />
    </>
  )
};