"use client";

import Image from 'next/image';

import SubscribeUser from '@/public/images/subscribe/subscribe.png';

export default function Subscribe() {
  return (
    <section className="subscribe-three-area pt-70 pb-70">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-6 p-lg-0">
            <div className="subscribe-three-img-wrap" style={{ backgroundImage: `url(${SubscribeUser.src})` }}>
              {/* <Image
                src={SubscribeUser}
                alt={'subscribe'}
                objectFit="cover"
                width={1310}
                height={834}
              /> */}
            </div>
          </div>
          <div className="col-lg-6 p-lg-0">
            <div className="subscribe-three-info-wrap bg-color-black">
              <div className="subscribe-three-info">
                <div className="section-title section-title-white text-anim">
                  <h2>Subscribe to our newsletter</h2>
                  <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout</p>
                </div>
                <div className="subscribe-three-form d-flex flex-column flex-lg-row mt-3 flex-grow-1">
                  <input className="w-100 me-lg-3 mb-3 mb-lg-0" type="email" placeholder="Enter Your Email" />
                  <button className="common-btn border-0 flex-shrink-0" type="submit">
                    <span>Submit</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
};
