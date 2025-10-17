"use client";

import React, { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../styles/testimonial.css";

const StarRating = ({ rating }) => {
  return (
    <div className="mb-3">
      {[...Array(5)].map((_, index) => (
        <i
          key={index}
          className={`bi bi-star-fill me-1 ${index < rating ? 'text-warning' : 'text-muted opacity-25'}`}
          style={{ fontSize: '1.2rem' }}
        ></i>
      ))}
    </div>
  );
};

const QuoteIcon = () => (
  <div className="position-absolute top-0 end-0 p-4">
    <i className="bi bi-quote quote-icon"></i>
  </div>
);

export default function Testimonial({ testimonials }) {
  const swiperRef = useRef(null);

  // Function to equalize heights after swiper initializes
  useEffect(() => {
    const equalizeHeights = () => {
      if (!swiperRef.current) return;
      
      // Get all slide elements
      const slideCards = document.querySelectorAll('.testimonial-card');
      
      if (slideCards.length === 0) return;
      
      // Reset heights first
      slideCards.forEach(card => {
        card.style.height = '';
      });
      
      // Calculate natural heights
      const heights = Array.from(slideCards).map(card => {
        const content = card.querySelector('.text-testimonial');
        const stars = card.querySelector('.mb-3');  // StarRating
        const author = card.querySelector('.testimonial-author');
        return content.offsetHeight + stars.offsetHeight + author.offsetHeight + 80; // Adding padding
      });
      
      // Find optimal height
      const optimalHeight = Math.max(...heights);
      
      // Set all cards to the optimal height
      slideCards.forEach(card => {
        card.style.height = `${optimalHeight}px`;
      });
    };
    
    // Run equalizeHeights after swiper initialization and window resize
    window.addEventListener('resize', equalizeHeights);
    
    // Small timeout to ensure swiper is fully initialized
    setTimeout(equalizeHeights, 100);
    
    return () => {
      window.removeEventListener('resize', equalizeHeights);
    };
  }, [testimonials]);

  return (
    <section className="testimonials pt-70 pb-70 ai-style-bg-color">
      <div className="testimonials-section">
        <div className="container-fluid px-4 px-lg-5">

          <div className="row justify-content-center pb-60">
            <div className="col-lg-7">
              <div className="section-title text-center text-anim">
                <span>Client Testimonials</span>
                <h2 className="main-section-title">Discover why businesses trust us</h2>
              </div>
            </div>
          </div>

          <div className="position-relative testimonial-wrapper mx-lg-5">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                dynamicBullets: false,
              }}
              navigation={{
                prevEl: '.swiper-button-prev-custom',
                nextEl: '.swiper-button-next-custom',
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                  slidesPerGroup: 1,
                },
                1024: {
                  slidesPerView: 3,
                  slidesPerGroup: 1,
                  spaceBetween: 32,
                }
              }}
              speed={800}
              effect="slide"
              className="pb-5"
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onImagesReady={() => {
                // Run height equalization when images have loaded
                setTimeout(() => {
                  const equalizeEvent = new Event('resize');
                  window.dispatchEvent(equalizeEvent);
                }, 200);
              }}
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={index}>
                  <div className="card border-0 border-dark shadow hover-lift d-flex flex-column testimonial-card">
                    <div className="card-body pt-5 p-4 p-xl-x-5 position-relative d-flex flex-column h-100">
                      <QuoteIcon />
                      <div className="flex-grow-1">
                        <StarRating rating={testimonial.rating} />
                        <p className="fs-6 mb-4 text-testimonial text-justify">{testimonial.text}</p>
                      </div>
                      
                      <div className="testimonial-author mt-auto">
                        <h5 className="fw-bold mb-1">{testimonial.name}</h5>
                        <p className="text-muted small mb-0">{testimonial.position}</p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};