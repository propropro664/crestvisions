// "use client";

import ServiceHero from "@/components/service/ServiceHero";
import ServicesGrid from "@/components/service/ServiceGrid";

import {
  emailMktHeroDesc,
  emailMktHeroImg,
  emailMktHeroTitle,
  emailMktServices,
  emailMktSrvDesc,
  emailMktSrvTitle,
} from "@/db/agencyService";

export const metadata = {
  title: "Email Marketing Services - Crest Visions",
  description:
    "Crest Visions offers email marketing services in UAE. Our email marketing services include email campaigns, email automation, email templates, email analytics, and email integrations. We use the latest email marketing tools like Mailchimp, Constant Contact, GetResponse, and Hubspot to deliver high-quality email marketing solutions.",
  keywords: [
    "email marketing services in uae",
    "email campaigns",
    "email automation",
    "email templates",
    "email analytics",
    "email integrations",
    "mailchimp",
    "constant contact",
    "getresponse",
    "hubspot"
  ]
};

export default function page() {

  return (
    <>
      <ServiceHero
        title={emailMktHeroTitle}
        description={emailMktHeroDesc}
        img={emailMktHeroImg}
      />

      <ServicesGrid
        title={emailMktSrvTitle}
        description={emailMktSrvDesc}
        services={emailMktServices}
      />
    </>
  )
};