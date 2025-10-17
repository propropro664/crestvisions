"use client";

import LandingHero from "@/components/LandingHero";
import History from "@/components/History";
import Counter from "@/components/Counter";
import Service from "@/components/Service";
import TeamMember from "@/components/TeamMember";
import Gallery from "@/components/Gallery";
import Price from "@/components/Price";
import Subscribe from "@/components/Subscribe";
import LandingBlog from "@/components/LandingBlog";
import Brand from "@/components/Brand";
import Testimonial from "@/components/Testimonial";
import CollaborationLogos from "@/components/CollaborationLogos";
import ServiceBenefit from "@/components/service/ServiceBenefit";
import {
  commCollab,
  commCollabImgs,
  erpBrands,
  erpSolBrandDesc
} from "@/db/agencyService";
import {
  lpWhyUs,
  pricingPlans,
  serviceGallery,
  aboutUsWhyUs,
  testimonials,
  idtsWeSrv,
  aboutUs
} from "@/db/general";
import { blogPostListing } from "@/db/blog";
import TaxServiceTable from "@/components/ServiceTable";
import AboutUs from "@/components/AboutUs";
import StaticContent from "@/components/StaticContent";
import CoreService from "@/components/CoreService";
import IndustriesSection from "@/components/IndustriesSection";
import "@/styles/industries.css";

export default function Home() {
  return (
    <>
  <LandingHero />

      {/* About Us */}
      <div style={{ marginBottom: '5px' }}>
        <StaticContent
          subTitle={aboutUs.subtitle}
          mainTitle={aboutUs.title}
          content={aboutUs.description}
        />
      </div>

      <div style={{ marginBottom: '5px' }}>
        <Counter />
      </div>

      <div style={{ marginBottom: '5px' }}>
        <CoreService
          title={serviceGallery.title}
          desc={serviceGallery.desc}
          services={serviceGallery.services}
        />
      </div>

      {/* Our Commercial Collaborations section moved here */}
      <div style={{ marginBottom: '5px' }}>
        <CollaborationLogos
          description={commCollab}
          images={commCollabImgs}
        />
      </div>

      {/* Why Us / Benefits */}
      <div style={{ marginBottom: '5px' }}>
        <History
          data={lpWhyUs}
        />
      </div>

        {/* Pricing section moved here */}
        <div style={{ marginBottom: '5px' }}>
          <Price plans={pricingPlans} />
        </div>

      {/* ERP Products section moved here */}
      <div style={{ marginBottom: '5px' }}>
        <Brand
          description={erpSolBrandDesc}
          images={erpBrands}
        />
      </div>

      <div style={{ marginBottom: '5px' }}>
        <IndustriesSection />
      </div>

      
      {/* Blogs & News Slider */}
      <div style={{ marginBottom: '5px' }}>
        <LandingBlog
          blogPostListing={blogPostListing}
        />
      </div>

      <div style={{ marginBottom: '5px' }}>
        <Testimonial testimonials={testimonials} />
      </div>

      

      
    </>
  );
};