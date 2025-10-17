"use client";

import Image from "next/image";
import styles from "@/styles/servicesGrid.module.css";
import PropTypes from "prop-types";

export default function ServicesGrid({ title, description, services, note }) {

  const getCardClass = (index) => {
    switch (index) {
      case 0:
        return styles.cardOne;
      case 1:
        return styles.cardTwo;
      case 2:
        return styles.cardThree;
      default:
        return "h-100";
    }
  };

  return (
    <>
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="section-title text-center text-anim mb-24">
              <span>{title}</span>
              <h3>{description}</h3>
            </div>
          </div>
        </div>
        <div className="row g-4 justify-content-center">
          {services.map((service, index) => (
            <div key={index} className="col-12 col-sm-6 col-md-4">
              <div className="custom-services-list">
                <div className="service-item" style={{
                  fontSize: '18px',
                  fontWeight: '500',
                  lineHeight: '1.6',
                  color: '#67687A',
                  padding: '25px',
                  position: 'relative',
                  marginBottom: '20px',
                  transition: 'all 0.3s ease',
                  background: '#fff',
                  borderRadius: '10px',
                  borderLeft: '3px solid #F44730',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  <h5 className="service-title" style={{
                    fontSize: '20px',
                    color: '#171717',
                    marginBottom: '15px',
                    fontWeight: '600'
                  }}>{service.title}</h5>
                  <p style={{ 
                    fontSize: '16px',
                    color: '#67687A',
                    margin: 0,
                    lineHeight: '1.6',
                    flex: 1
                  }}>
                    {service.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {note && (
        <div className="col-12 text-center mt-4 mb-24">
          <p className="font-weight-bold">
            {note}
          </p>
        </div>
      )}
    </>
  );
};

ServicesGrid.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  services: PropTypes.object
};