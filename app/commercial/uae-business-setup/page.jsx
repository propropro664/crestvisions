// "use client";

import AboutUs from "@/components/AboutUs";
import ContactCTA from "@/components/ContactCTA";
import ServiceBenefit from "@/components/service/ServiceBenefit";
import ServicesGrid from "@/components/service/ServiceGrid";
import {
  uaeBizSetup,
  uaeBizSetupSrv,
  uaeBizSetupSrvDesc,
  uaeBizSetupSrvTitle,
  uaeBizSetupZones,
  uaeBizSetupZonesDesc,
  uaeBizSetupZonesTitle
} from "@/db/agencyService";

export const metadata = {
  title: "UAE Business Setup Consultants - Crest Visions",
  description:
    "Get expert assistance with your UAE business setup needs. Our team of professionals provides comprehensive services for company formation, PRO services, and local sponsorship in Dubai and across the UAE.",
  keywords: [
    "UAE business setup consultants",
    "Free zone company formation in UAE",
    "PRO services in Dubai",
    "Local sponsorship services UAE",
    "Business setup in Dubai",
    "Company formation in UAE",
    "UAE company registration",
    "Business registration in Dubai"
  ],
};

export default function page() {
  return (
    <>
      <AboutUs
        title={uaeBizSetup.title}
        subtitle={uaeBizSetup.subtitle}
        description={uaeBizSetup.description}
        listItems={uaeBizSetup.listItems}
        imageSrc={uaeBizSetup.imgSrc}
        imageAlt={uaeBizSetup.imgAlt}
        yearsOfExperience={uaeBizSetup.yearsOfExperience}
      />

      <ServiceBenefit
        title={uaeBizSetupZonesTitle}
        description={uaeBizSetupZonesDesc}
        benefits={uaeBizSetupZones}
      />

      <ServicesGrid
        title={uaeBizSetupSrvTitle}
        description={uaeBizSetupSrvDesc}
        services={uaeBizSetupSrv}
      />

      <ContactCTA />
    </>
  )
};