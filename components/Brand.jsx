"use client";

// React imports
import React from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Brand({ description, images }) {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 4000,
    cssEase: "linear",
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <section>
      <div className="brand-area bg-sec-black">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div className="section-title text-center text-anim mb-1">
                <h3 className="mb-1 pb-4">{description}</h3>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-12">
              <Slider {...settings} className="brand-slider">
                {images.map((image, index) => {
                  const isLinkObject = typeof image === 'object' && image.link && image.img;

                  if (isLinkObject) {
                    return (
                      <div key={index} className="brand-slide">
                        <Link href={image.link} target="_blank">
                          <Image
                            src={image.img}
                            alt={`Brand ${index + 1}`}
                            className="brand-img-bg-black cursor-pointer"
                            width={image.width}
                            height={image.height}
                          />
                        </Link>
                      </div>
                    );
                  }

                  return (
                    <div key={index} className="brand-slide">
                      <Image
                        src={image}
                        alt={`Brand ${index + 1}`}
                        className="brand-img-bg-black"
                        width={200}
                        height={200}
                      />
                    </div>
                  );
                })}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Brand.propTypes = {
  description: PropTypes.string,
  images: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.any),  // Can be string or object with link & img
    PropTypes.arrayOf(PropTypes.shape({
      link: PropTypes.string.isRequired,
      img: PropTypes.any.isRequired
    }))
  ]).isRequired,
  isStatic: PropTypes.bool
};