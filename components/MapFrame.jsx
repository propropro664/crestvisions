"use client";

import Image from 'next/image'

export default function MapFrame() {
  return (
    <div className="map-area">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 p-0 pb-5">
            <div className="map-wrap">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.7912493764698!2d55.6804444!3d25.277606799999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ef59333cdc4230d%3A0x619b40557215b586!2sShams%20Business%20Center!5e0!3m2!1sen!2s!4v1746126163427!5m2!1sen!2s"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                // loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
};
