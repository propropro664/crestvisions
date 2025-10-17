'use client';
import Image from 'next/image';

const industries = [
  {
    name: "Real Estate & Construction",
    icon: "/images/industries_icons/Real Estate & Construction.png"
  },
  {
    name: "Healthcare",
    icon: "/images/industries_icons/Healthcare.png"
  },
  {
    name: "Retail & E-Commerce",
    icon: "/images/industries_icons/Retail & E-Commerce.png"
  },
  {
    name: "Technology & Startups",
    icon: "/images/industries_icons/Technology & Startups.png"
  },
  {
    name: "Hospitality & Tourism",
    icon: "/images/industries_icons/Hospitality & Tourism.png"
  },
  {
    name: "Transportation & Logistics",
    icon: "/images/industries_icons/Transportation & Logistics.png"
  },
  {
    name: "Manufacturing & Trading",
    icon: "/images/industries_icons/Manufacturing & Trading.png"
  },
  {
    name: "Education",
    icon: "/images/industries_icons/Education.png"
  }
];

const IndustriesSection = () => {
  return (
    <section className="industries-section py-5 ai-style-bg-color">
      <div className="container">
        <h2 className="text-left mb-5">Industries We Serve</h2>
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="d-flex flex-wrap gap-3">
              {industries.map((industry, index) => (
                <div key={index} className="mb-3">
                  <div 
                    className="industry-card p-2 rounded" 
                    style={{ 
                      width: '261px', 
                      height: '97.6px', 
                      display: 'flex',
                      alignItems: 'center',
                      backgroundColor: '#fcfaf3'
                    }}
                  >
                    <div className="industry-icon me-2">
                      <Image
                        src={industry.icon}
                        alt={industry.name}
                        width={55}
                        height={55}
                      />
                    </div>
                    <h3 className="h6 mb-0 text-center flex-grow-1">{industry.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-5">
            <div className="experience-section position-relative">
              <Image
                src="/images/experience.png"
                alt="15+ Years of Experience"
                width={500}
                height={400}
                className="img-fluid"
                priority
              />
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
