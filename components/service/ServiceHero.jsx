"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import PropTypes from "prop-types";
import { CONTACT_PATH } from "@/config";

export default function ServiceHero({
  title,
  description,
  buttonText = "Get a quote",
  buttonLink = CONTACT_PATH,
  img = null,
}) {
  const [expanded, setExpanded] = useState(false);
  const words = description.split(" ");
  const shouldTruncate = words.length > 15;
  const shortDescription = words.slice(0, 15).join(" ");

  return (
    <section className="hero-area hero-area-two position-relative">
      <div className="hero-background-shapes"></div>
      <div className="container">
        <div className="row align-items-center justify-content-between">
          {/* Content Column */}
          <div className="col-xxl-6 col-xl-6 col-lg-7 order-1 order-lg-0 mt-4 mt-lg-0">
            <div className="hero-info-wrap hero-info-wrap-two text-center text-lg-start">
              {/* Title with improved styling */}
              <h1 className="hero-title">{title}</h1>

              <div className="hero-content">
                {/* Description with read more/less functionality */}
                <p className="hero-description">
                  {expanded
                    ? description
                    : shouldTruncate
                      ? `${shortDescription}... `
                      : description}
                  {shouldTruncate && (
                    <button
                      className="read-more-btn"
                      onClick={() => setExpanded(!expanded)}
                      aria-expanded={expanded}
                    >
                      {expanded ? "Read Less" : "Read More"}
                    </button>
                  )}
                </p>

                {/* CTA Button with enhanced styling */}
                <div className="hero-btn-wrap">
                  <Link href={buttonLink} className="common-btn hover-effect">
                    <span className="btn-content">
                      {buttonText}
                      <svg width="15" height="14" viewBox="0 0 15 14" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M13.6875 7.71875L8.6875 12.7188C8.3125 13.125 7.65625 13.125 7.28125 12.7188C6.875 12.3438 6.875 11.6875 7.28125 11.3125L10.5625 8H1C0.4375 8 0 7.5625 0 7C0 6.46875 0.4375 6 1 6H10.5625L7.28125 2.71875C6.875 2.34375 6.875 1.6875 7.28125 1.3125C7.65625 0.90625 8.3125 0.90625 8.6875 1.3125L13.6875 6.3125C14.0938 6.6875 14.0938 7.34375 13.6875 7.71875Z"
                          fill="currentColor"
                        />
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="col-lg-5 order-0 order-lg-1">
            <div className="hero-image-wrap">
              {img ? (
                <Image
                  src={img}
                  alt="Service illustration"
                  width={498}
                  height={556}
                  className="hero-image"
                />
              ) : (
                <div className="placeholder-image">
                  <span>Image not available</span>
                </div>
              )}
              <div className="image-decoration-circle top"></div>
              <div className="image-decoration-circle bottom"></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-area {
          padding: 80px 0;
          overflow: hidden;
          z-index: 1;
          position: relative;
          background-color: #1a1a1a;
          color: #f5f5f5;
        }

        .hero-background-shapes {
          position: absolute;
          top: 0;
          right: 0;
          width: 30%;
          height: 50%;
          background-color: rgba(30, 30, 30, 0.7);
          border-bottom-left-radius: 100%;
          z-index: -1;
        }

        .hero-title {
          font-size: 2.75rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          color: #ffffff !important;
          animation: fadeIn 0.6s ease-in-out;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: justify;
        }

        .hero-description {
          font-size: 1.25rem;
          line-height: 1.6;
          color: #d1d1d1;
          margin-bottom: 1rem;
        }

        .read-more-btn {
          background: none;
          border: none;
          color: #F44730;
          font-weight: 500;
          cursor: pointer;
          padding: 0;
          font-size: 1rem;
          margin-left: 0.25rem;
          transition: color 0.2s ease;
        }

        .read-more-btn:hover {
          color: #F44730;
          text-decoration: underline;
        }

        .read-more-btn:focus {
          outline: none;
          text-decoration: underline;
        }

        .hero-btn-wrap {
          margin-top: 0.5rem;
        }

        .common-btn {
          display: inline-flex;
          align-items: center;
          padding: 0.875rem 1.75rem;
          background-color: #F44730;
          color: white;
          font-weight: 600;
          border-radius: 0.375rem;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .common-btn:hover {
          background-color: #F44730;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .btn-content {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .hero-image-wrap {
          position: relative;
          overflow: hidden;
          transition: transform 0.4s ease;
        }

        .hero-image-wrap:hover {
          transform: scale(1.02);
        }

        .hero-image {
          width: 100%;
          height: auto;
          display: block;
        }

        .placeholder-image {
          aspect-ratio: 9/10;
          background-color: #2a2a2a;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #aaaaaa;
          font-style: italic;
        }

        .image-decoration-circle {
          position: absolute;
          border-radius: 50%;
          filter: blur(20px);
        }

        .image-decoration-circle.top {
          width: 120px;
          height: 120px;
          top: -20px;
          right: -20px;
        }

        .image-decoration-circle.bottom {
          width: 150px;
          height: 150px;
          bottom: -30px;
          left: -30px;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 991px) {
          .hero-area {
            padding: 60px 0;
          }
          
          .hero-title {
            font-size: 2.25rem;
          }
        }

        @media (max-width: 767px) {
          .hero-title {
            font-size: 2rem;
          }
          
          .hero-description {
            font-size: 1.125rem;
          }
          
          .common-btn {
            padding: 0.75rem 1.5rem;
          }
          .container {
            padding-top: 50px;
          }
        }
      `}</style>
    </section>
  );
}

ServiceHero.propTypes = {
  title: PropTypes.node.isRequired,
  description: PropTypes.string.isRequired,
  buttonText: PropTypes.string,
  buttonLink: PropTypes.string,
  img: PropTypes.object,
};