"use client";
import Link from "next/link";

const TechServices = () => {
  const services = [
    {
      title: "Web Development",
      description: "Custom web solutions tailored to your business needs",
      link: "/tech/web-development-services"
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications",
      link: "/tech/mobile-app-development-services"
    },
    {
      title: "AI/ML",
      description: "Artificial Intelligence and Machine Learning solutions",
      link: "/tech/machine-learning"
    },
    {
      title: "Social Media Management",
      description: "Strategic social media solutions to grow your brand's online presence",
      link: "/tech/social-media-management"
    },
    {
      title: "Google Ads – PPC",
      description: "Targeted advertising campaigns for maximum ROI",
      link: "/tech/google-ads-ppc"
    },
    {
      title: "Search Engine Optimization",
      description: "Improve your website's visibility and ranking",
      link: "/tech/search-engine-optimization"
    }
  ];

  return (
    <section className="tech-services-section py-120">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-8 col-lg-10">
            <div className="section-title text-center mb-4">
              <h2>Digital Transformation Services</h2>
              <p>Transform your business with our cutting-edge digital solutions</p>
            </div>
          </div>
        </div>
        <div className="row justify-content-center g-4">
          {services.map((service, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <Link href={service.link} className="tech-service-link">
                <div className="service-card h-100">
                  <div className="service-card-body">
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-description">{service.description}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechServices;