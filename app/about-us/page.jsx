// "use client";

import AboutUs from '@/components/AboutUs';
import ContactCTA from '@/components/ContactCTA';
import History from '@/components/History';
import Breadcrumb from '@/components/includes/Breadcrumb';
import ServiceBenefit from '@/components/service/ServiceBenefit';
import { aboutUs, aboutUsOurs, aboutUsWhyUs } from '@/db/general';

export const metadata = {
  title: "About Us - Crest Visions",
  description: "Learn more about Crest Visions, our history, mission, and the values that drive us to provide exceptional services to our clients.",
  keywords: [
    "Crest Visions",
    "about us",
    "company history",
    "mission and values",
    "exceptional services",
    "client-focused",
    "trusted business partner"
  ]
};

export default function index() {
  return (
    <>
      <Breadcrumb />

      <AboutUs
        title={aboutUs.title}
        subtitle={aboutUs.subtitle}
        description={aboutUs.description}
        listItems={aboutUs.listItems}
        imageSrc={aboutUs.imgSrc}
        imageAlt={aboutUs.imgAlt}
        yearsOfExperience={aboutUs.yearsOfExperience}
      />

      <History data={aboutUsOurs} />

      <ServiceBenefit
        title={aboutUsWhyUs.title}
        description={aboutUsWhyUs.desc}
        benefits={aboutUsWhyUs.benefits}
      />

      <ContactCTA />
    </>
  )
};