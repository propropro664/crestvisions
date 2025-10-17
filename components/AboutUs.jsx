"use-client";

import Image from "next/image";
import "@/styles/aboutCards.css";

export default function AboutUs({
  title,
  subtitle,
  description,
  listItems,
  imageSrc,
  imageAlt,
  yearsOfExperience,
}) {
  return (
    <section className="about-area pt-32 pb-32">
      <div className="container">
        <div className="row justify-content-between align-items-center">
          <div className="col-lg-6 col-xl-6 order-1 order-lg-0 mobt-35">
            <div className="section-title title-anim">
              <span>{subtitle}</span>
              <h2>{title}</h2>
              <div className="text-justify">
                {description}
              </div>
            </div>

            <div className="features-grid mt-5">
              <div className="row row-cols-1 row-cols-sm-2 g-4">
                {listItems?.map((item, index) => (
                  <div className="col" key={index}>
                    <div className="feature-card p-4 border border-light shadow h-100 d-flex align-items-center">
                      <div className="me-3">
                        <div className="feature-icon icon-circle d-flex align-items-center justify-content-center rounded-circle" style={{ width: "32px", height: "32px" }}>
                          <i className="bi bi-check2 text-white fs-5"></i>
                        </div>
                      </div>
                      <h5 className="feature-text m-0 fw-normal">{item}</h5>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
          <div className="col-lg-6 col-xl-5 order-0 order-lg-1">
            <div className="about-img-wrap text-lg-end position-relative">
              <Image src={imageSrc} alt={imageAlt} width={1052} height={1252} />
              <div className="about-hover-info-wrap position-absolute">
                <div className="about-hover-info d-flex align-items-center">
                  <h2>{yearsOfExperience}+</h2>
                </div>
                <h3>Years Of Experience</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
