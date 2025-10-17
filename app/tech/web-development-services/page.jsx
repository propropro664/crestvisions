// "use client";

import Brand from "@/components/Brand";
import ServiceHero from "@/components/service/ServiceHero";
import ServicesGrid from "@/components/service/ServiceGrid";
import ServiceBenefit from "@/components/service/ServiceBenefit";

import {
  webMngBnfDesc,
  webMngBnfTitle,
  webMngHeroDesc,
  webMngHeroImg,
  webMngHeroTitle,
  webMngServices,
  webMngServicesBenefits,
  webMngSrvDesc,
  webMngSrvTitle
} from "@/db/agencyService";

export const metadata = {
  title: "Web Development Services - Crest Visions",
  description:
    "Crest Visions offers web development services in Dubai, UAE. Our web development services include custom web development, web design, web application development, e-commerce development, responsive web design, and more. We use the latest web development technologies like HTML5, CSS3, JavaScript, React, Angular, Vue.js, Node.js, and Ruby on Rails to deliver high-quality web solutions.",
  keywords: [
    "web development services in Dubai",
    "web development services in UAE",
    "custom web development",
    "web design",
    "web application development",
    "e-commerce development",
    "responsive web design",
    "latest web development technologies",
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Angular",
    "Vue.js",
    "Node.js",
    "Ruby on Rails"
  ],
};

export default function page() {

  return (
    <>
      <ServiceHero
        title={webMngHeroTitle}
        description={webMngHeroDesc}
        img={webMngHeroImg}
      />

      <ServicesGrid
        title={webMngSrvTitle}
        description={webMngSrvDesc}
        services={webMngServices}
      />

      <ServiceBenefit
        title={webMngBnfTitle}
        description={webMngBnfDesc}
        benefits={webMngServicesBenefits}
      />
    </>
  )
};