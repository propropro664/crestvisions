"use client";
import Image from "next/image";

const OtherCommercialServices = ({ title, description, services }) => {
  return (
    <section className="cv-card-section">
      <div className="container">
        <div className="section-title">
          <h2 className="section-heading">{title}</h2>
          <p className="section-subheading">{description}</p>
        </div>

        <div className="cv-card-grid">
          {services.map((service, index) => (
            <div key={index} className="cv-card cv-card-icon">
              <div className="cv-card-body">
                <div className="service-icon">
                  <Image 
                    src={service.img}
                    alt={service.title}
                    width={50}
                    height={50}
                  />
                </div>
                <h3 className="cv-card-title">{service.title}</h3>
                <p className="cv-card-description">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherCommercialServices;