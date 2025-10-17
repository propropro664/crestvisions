"use client";

import React, { useEffect } from "react";
import PropTypes from "prop-types";
import styles from "@/styles/ServiceBenefit.module.css";

export default function ServiceBenefit({ title, description, benefits }) {
  // Intersection Observer for animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const handleIntersect = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="service-benefit py-5 py-md-6">
      <div className="container">
        {/* Section Header */}

        <div className="row mb-5">
          <div className="col-lg-6 mx-auto text-center animate-on-scroll">
            <div className="section-title text-center text-anim">
              <span>{title}</span>
              <h2 className="title mb-4">{description}</h2>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="row g-4">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="col-md-6 col-lg-4 animate-on-scroll"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="custom-services-list-item" style={{
                  height: '100%'
                }}>
                <div className="cv-card" style={{
                  height: '100%',
                  padding: '25px',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  <h3 className="cv-card-title">{benefit.title}</h3>
                  <p className="cv-card-description">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

ServiceBenefit.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  benefits: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    })
  ).isRequired,
};