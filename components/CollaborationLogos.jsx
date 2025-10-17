"use client";

import React from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import Link from "next/link";

export default function CollaborationLogos({ description, images }) {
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
              <div className="d-flex justify-content-center align-items-center" style={{ gap: "60px" }}>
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
                  return null;
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

CollaborationLogos.propTypes = {
  description: PropTypes.string,
  images: PropTypes.arrayOf(PropTypes.shape({
    link: PropTypes.string.isRequired,
    img: PropTypes.any.isRequired
  })).isRequired,
};