// "use client";

import AboutUs from "@/components/AboutUs";
import ContactCTA from "@/components/ContactCTA";
import ServiceBenefit from "@/components/service/ServiceBenefit";
import ServicesGrid from "@/components/service/ServiceGrid";
import {
  antMnyLndAbout,
  antMnyLndBnfDesc,
  antMnyLndBnfTitle,
  antMnyLndServices,
  antMnyLndServicesBenefits,
  antMnyLndSrvDesc,
  antMnyLndSrvTitle
} from "@/db/agencyService";

export const metadata = {
  title: "Anti-Money Laundering (AML) Services - Crest Visions",
  description:
    "Crest Visions offers anti-money laundering (AML) services in UAE. Our AML services include AML risk assessment, AML policies and procedures development, employee training and awareness programs, transaction monitoring and reporting, and AML audits and reviews. We also provide AML compliance services to help businesses comply with UAE AML laws and regulations.",
  keywords: [
    "anti-money laundering services in uae",
    "aml risk assessment",
    "aml policies and procedures development",
    "employee training and awareness programs",
    "transaction monitoring and reporting",
    "aml audits and reviews",
    "aml compliance services",
    "uae aml laws and regulations"
  ]
};

export default function page() {
  return (
    <>
      <AboutUs
        title={antMnyLndAbout.title}
        subtitle={antMnyLndAbout.subtitle}
        description={antMnyLndAbout.description}
        listItems={antMnyLndAbout.listItems}
        imageSrc={antMnyLndAbout.imgSrc}
        imageAlt={antMnyLndAbout.imgAlt}
        yearsOfExperience={antMnyLndAbout.yearsOfExperience}
      />

      <ServicesGrid
        title={antMnyLndSrvTitle}
        description={antMnyLndSrvDesc}
        services={antMnyLndServices}
      />

      <ServiceBenefit
        title={antMnyLndBnfTitle}
        description={antMnyLndBnfDesc}
        benefits={antMnyLndServicesBenefits}
      />

      <ContactCTA />
    </>
  )
};