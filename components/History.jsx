"use client";

// React imports
import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import Image from 'next/image';

export default function History({ data }) {
  const isArray = Array.isArray(data);
  const adjustedPadding = isArray ? 'py-3 py-md-4' : 'py-2 py-md-3';

  // Create array if single object is passed
  if (!Array.isArray(data)) {
    data = [data];
  }

  // Simple intersection observer for scroll animations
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
    <section className={`history-section ${adjustedPadding} overflow-hidden`}>
      {data?.map((item, index) => (
        <div
          key={item.id || index}
          className={`history-item ${index % 2 !== 0 ? 'bg-light' : ''} py-5`}
        >
          <div className="container">
            <div
              className={`row align-items-center justify-content-between ${index % 2 !== 0 ? 'flex-row-reverse' : ''
                } g-4 g-lg-5`}
            >
              {/* Image Column */}
              <div className="col-lg-5">
                <Image className="img-fluid history-image" src={item.image} alt={item.imageAlt} width={532} height={610} quality={90} />
                {item.year && (
                  <div className="year-badge position-absolute top-0 end-0 text-white px-3 py-2 fs-5 fw-bold m-3 rounded-pill">
                    {item.year}
                  </div>
                )}
              </div>

              {/* Content Column */}
              <div className="col-lg-6">
                <div className="history-content animate-on-scroll pe-lg-4">
                  <div className="mb-4">
                    <div className="section-title">
                      <span>{item.subtitle}</span>
                      <h2>{item.title}</h2>
                    </div>
                    <div className="title-divider mb-4"></div>
                    <p className="description lead">{item.description}</p>
                  </div>

                  {item?.listing?.length > 0 && (
                    <div className="listing-box history-listing-box mt-4">
                      {item.listing.map((listItem, listIndex) => (
                        <div key={listIndex} className="single-listing-box animate-on-scroll">
                          <div className="listing-box-icon-wrap">
                            {listIndex + 1}
                          </div>
                          <div className="listing-box-info">
                            <h2>{listItem.title}</h2>
                            <p>{listItem.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

History.propTypes = {
  data: PropTypes.oneOfType([
    PropTypes.shape({
      id: PropTypes.number,
      image: PropTypes.string.isRequired,
      imageAlt: PropTypes.string,
      subtitle: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      year: PropTypes.string,
      listing: PropTypes.arrayOf(
        PropTypes.shape({
          title: PropTypes.string.isRequired,
          text: PropTypes.string.isRequired,
        })
      ).isRequired,
    }),
    PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.number,
        image: PropTypes.string.isRequired,
        imageAlt: PropTypes.string,
        subtitle: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        description: PropTypes.string.isRequired,
        year: PropTypes.string,
        listing: PropTypes.arrayOf(
          PropTypes.shape({
            title: PropTypes.string.isRequired,
            text: PropTypes.string.isRequired,
          })
        ).isRequired,
      })
    ),
  ]).isRequired,
};