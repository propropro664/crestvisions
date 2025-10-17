"use client";

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { CountUp } from 'countup.js';

import Award from "@/public/images/counter/award.svg";
import CompleteThree from "@/public/images/counter/complete-three.svg";
import HappyClient from "@/public/images/counter/happy-client.svg";
import Review from "@/public/images/counter/review.svg";

export default function Counter() {
  const counterRefs = useRef([]);

  useEffect(() => {
    // Initialize CountUp for each counter
    counterRefs.current.forEach((ref, index) => {
      if (ref) {
        const finalValue = parseInt(ref.getAttribute('data-counter-final'), 10);

        const countUp = new CountUp(ref, finalValue, {
          duration: 2,
          enableScrollSpy: true,
          scrollSpyDelay: 100 * (index + 1), // Delay for each counter
        });

        // Start the animation
        if (!countUp.error) {
          countUp.start();
        } else {
          console.error(countUp.error);
        }
      }
    });
  }, []);

  return (
    <section className="counter-area pt-70 pb-70 slim-counter">
      <div className="counter-area-three">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-3 col-lg-4 col-md-6 fade_left">
              <div className="d-flex align-items-center justify-content-center counter-item-box-wrap">
                <Image className="flex-shrink-0" src={Review} alt="" width={50} height={50} />
                <div className="counter-item-wrap">
                  <h3 className="counter-text mb-2">Complete project</h3>
                  <div className="counter-item position-relative d-flex align-items-center">
                    <h2
                      ref={(el) => (counterRefs.current[1] = el)}
                      className="counter"
                      data-counter-final="500"
                    >
                      0
                    </h2>
                    <span className="counter-sign">+</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-lg-4 col-md-6 fade_left">
              <div className="d-flex align-items-center justify-content-center counter-item-box-wrap">
                <Image className="flex-shrink-0" src={CompleteThree} alt="" width={50} height={50} />
                <div className="counter-item-wrap">
                  <h3 className="counter-text mb-2">Years of Experience</h3>
                  <div className="counter-item position-relative d-flex align-items-center">
                    <h2
                      ref={(el) => (counterRefs.current[2] = el)}
                      className="counter"
                      data-counter-final="15"
                    >
                      0
                    </h2>
                    <span className="counter-sign">+</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-lg-4 col-md-6 fade_left">
              <div className="d-flex align-items-center justify-content-center counter-item-box-wrap">
                <Image className="flex-shrink-0" src={HappyClient} alt="" width={50} height={50} />
                <div className="counter-item-wrap">
                  <h3 className="counter-text mb-2">Happy Clients</h3>
                  <div className="counter-item position-relative d-flex align-items-center">
                    <h2
                      ref={(el) => (counterRefs.current[3] = el)}
                      className="counter"
                      data-counter-final="200"
                    >
                      0
                    </h2>
                    <span className="counter-sign">+</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-lg-4 col-md-6 fade_left">
              <div className="d-flex align-items-center justify-content-center counter-item-box-wrap">
                <Image className="flex-shrink-0" src={Award} alt="" width={50} height={50} />
                <div className="counter-item-wrap">
                  <h3 className="counter-text mb-2">Services Offered</h3>
                  <div className="counter-item position-relative d-flex align-items-center">
                    <h2
                      ref={(el) => (counterRefs.current[4] = el)}
                      className="counter"
                      data-counter-final="150"
                    >
                      0
                    </h2>
                    <span className="counter-sign">+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}