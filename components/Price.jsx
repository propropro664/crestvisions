"use client";

import Image from "next/image";
import Tick from "@/public/images/pricing/tick.svg";
import Link from "next/link";

const PricingCard = ({ plans }) => {
  return (
    <section className="price-two-area ai-style-bg-color pt-70 pb-70">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="section-title text-center text-anim">
              <span>Best Pricing</span>
              <h2 className="main-section-title">Our popular monthly packages</h2>
            </div>
          </div>
        </div>
        <div className="row mt-60 justify-content-center">
          {plans.map((plan, index) => (
            <div key={index} className="col-lg-3 col-md-6 fade_left">
              <div className={`price-two-box ${plan.isActive ? "price-two-box-active" : ""} bg-color-of-white overflow-hidden`}>
                <div className="price-two-tag text-center">
                  <abbr>{plan.name}</abbr>
                  <div className="price-pkg">
                    <span className="price-pkg-curr">
                      AED
                    </span>
                    <span className="price-pkg-amt">
                      {plan.price}
                    </span>
                    <span className="price-pkg-time">
                      /month
                    </span>
                  </div>
                </div>
                <div className="price-two-desc">
                  <h3>{plan.description}</h3>
                  <ul>
                    {plan.features.map((feature, i) => (
                      <li key={i} className="sidebar-tag">
                        <Image src={Tick} alt="tick" width={16} height={12} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="price-two-btn text-center">
                    <Link
                      href={`${plan.navLink}#dynamic-table`}
                      className={`common-btn ${plan.isActive ? "" : "orange-border"}`}
                    >
                      <span>
                        Learn More
                        <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M13.6875 7.71875L8.6875 12.7188C8.3125 13.125 7.65625 13.125 7.28125 12.7188C6.875 12.3438 6.875 11.6875 7.28125 11.3125L10.5625 8H1C0.4375 8 0 7.5625 0 7C0 6.46875 0.4375 6 1 6H10.5625L7.28125 2.71875C6.875 2.34375 6.875 1.6875 7.28125 1.3125C7.65625 0.90625 8.3125 0.90625 8.6875 1.3125L13.6875 6.3125C14.0938 6.6875 14.0938 7.34375 13.6875 7.71875Z" fill="currentColor"></path>
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingCard;
