"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import HeroSP2 from "@/public/images/landing-hero/hero-2-sp.png";
import Link from "next/link";
import { ABOUT_PATH, CONTACT_PATH } from "@/config";
import teamImage1 from "@/public/images/landing-hero/team-images/team1.jpg";
import teamImage2 from "@/public/images/landing-hero/team-images/team2.jpg";
import teamImage3 from "@/public/images/landing-hero/team-images/team3.jpg";
import teamImage4 from "@/public/images/landing-hero/team-images/team4.jpg";
import BgImg from "@/public/images/landing-hero/hero-bg-img-3.png";

export default function LandingHero() {
  const heroImages = [teamImage1, teamImage2, teamImage3, teamImage4];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
        setIsTransitioning(false);
      }, 500); // Half of the transition duration
    }, 5000);

    return () => clearInterval(timer);
  }, [heroImages.length]);

  return (
    <section className="hero-area hero-three position-relative z-index-one">
      <div className="hero-images-container">
        <Image
          key={currentImageIndex}
          src={heroImages[currentImageIndex]}
          alt={`Team Image ${currentImageIndex + 1}`}
          fill
          priority
          className={`hero-bg-image active ${isTransitioning ? 'transitioning' : ''}`}
          style={{ 
            objectFit: 'cover',
            filter: "brightness(35%)",
            zIndex: -1
          }}
          quality={100}
        />
        <Image
          key={`next-${currentImageIndex}`}
          src={heroImages[(currentImageIndex + 1) % heroImages.length]}
          alt={`Next Team Image`}
          fill
          className="hero-bg-image next-image"
          style={{ 
            objectFit: 'cover',
            filter: "brightness(35%)",
            zIndex: -2
          }}
          quality={100}
        />
      </div>

      <div className="container position-relative">
        <div className="row">
          <div className="col-xxl-6 col-xl-6 col-lg-7">
            <div className="hero-info-wrap text-center text-lg-start">
              <h1 className="mt-lg-5 mt-4">
                Crest Visions Empowering UAE Businesses with <span>Smart Accounting, Tax & Digital Solutions</span>
              </h1>
              <p className="hero-subtitle mt-3">
                We provide end-to-end business solutions helping you grow confidently in the UAE market.
              </p>
              <div className="hero-cta-wrap">
                <Link className="common-btn" href={CONTACT_PATH}>
                  <span>
                    Get a Quote Today
                  <svg
                    width="15"
                    height="14"
                    viewBox="0 0 15 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.6875 7.71875L8.6875 12.7188C8.3125 13.125 7.65625 13.125 7.28125 12.7188C6.875 12.3438 6.875 11.6875 7.28125 11.3125L10.5625 8H1C0.4375 8 0 7.5625 0 7C0 6.46875 0.4375 6 1 6H10.5625L7.28125 2.71875C6.875 2.34375 6.875 1.6875 7.28125 1.3125C7.65625 0.90625 8.3125 0.90625 8.6875 1.3125L13.6875 6.3125C14.0938 6.6875 14.0938 7.34375 13.6875 7.71875Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </Link>
              </div>
              {/* counter removed from hero (moved under About Us) */}
            </div>
          </div>
        </div>
      </div>

      <Image
        className="position-absolute end-0 bottom-0 z-index-minus-one d-md-block d-none hero-illustration"
        src={HeroSP2}
        alt="Hero Illustration"
        width={300}
        height={300}
        priority
      />
    </section>
  );
}
