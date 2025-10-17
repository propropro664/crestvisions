"use client";

import galleryColor from "@/utils/galleryColor";
import Image from "next/image";
import Link from "next/link";

export default function Gallery({ title, desc, serviceGallery }) {
  return (
    <section className="gallery-area pt-70 pb-70">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="section-title text-center text-anim">
              <span>{title}</span>
              <h2>{desc}</h2>
            </div>
          </div>
        </div>
        <div className="row mt-60 justify-content-center">
          {serviceGallery.map((item, index) => (
            <div key={index} className="col-lg-4 col-md-6 fade_left">
              <div
                className={`gallery-box position-relative`}
                style={{ backgroundImage: galleryColor(index) }}
              >
                {/* <Image src={item.image} alt={item.title} layout="responsive" width={832} height={1014} /> */}
                <div className="gallery-hover-info-wrap position-absolute">
                  <div className="gallery-hover-info">
                    <h2>{item.title}</h2>
                    <p>{item.description}</p>
                  </div>
                  <Link href={item.link}>
                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M23.9099 7.5V19.6875C23.9099 20.0605 23.7617 20.4181 23.498 20.6819C23.2343 20.9456 22.8766 21.0938 22.5036 21.0938C22.1306 21.0938 21.773 20.9456 21.5092 20.6819C21.2455 20.4181 21.0974 20.0605 21.0974 19.6875V10.8984L8.49853 23.4949C8.23435 23.7591 7.87605 23.9075 7.50244 23.9075C7.12883 23.9075 6.77053 23.7591 6.50635 23.4949C6.24217 23.2307 6.09375 22.8724 6.09375 22.4988C6.09375 22.1252 6.24217 21.7669 6.50635 21.5027L19.1052 8.90625H10.3161C9.94315 8.90625 9.58546 8.75809 9.32174 8.49437C9.05802 8.23065 8.90986 7.87296 8.90986 7.5C8.90986 7.12704 9.05802 6.76935 9.32174 6.50563C9.58546 6.24191 9.94315 6.09375 10.3161 6.09375H22.5036C22.8766 6.09375 23.2343 6.24191 23.498 6.50563C23.7617 6.76935 23.9099 7.12704 23.9099 7.5Z" fill="currentColor" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};