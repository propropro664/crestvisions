"use client";

import Image from 'next/image';
import HistoryTwoImg from '@/public/images/history/history-img-1.png';
import Consulting from '@/public/images/history/consulting.svg';
import Expert from '@/public/images/history/expert.svg';

export default function History2() {
  return (
    <section className="history-area pt-120 pb-120 overflow-hidden">
      <div className="container-fluid">
        <div className="row align-items-center gx-lg-5">
          <div className="col-lg-6 ps-lg-0">
            <div className="history-img-wrap">
              <Image
                className="w-100"
                src={HistoryTwoImg}
                alt=""
                width={500}
                height={500}
              />
            </div>
          </div>
          <div className="col-lg-6 mobt-35">
            <div className="history-info-wrap">
              <div className="section-title title-anim">
                <span>Our History</span>
                <h2>Where innovation is meets excellence</h2>
                <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour</p>
              </div>
              <div className="listing-box history-listing-box mt-4">
                <div className="single-listing-box fade_left">
                  <div className="listing-box-icon-wrap">
                    <Image
                      src={Consulting}
                      alt=""
                      width={50}
                      height={50}
                    />
                  </div>
                  <div className="listing-box-info">
                    <h2>Lumina Consulting</h2>
                    <p>There are many variations of passages of Lorem Ipsum available but the majority have suffered alternative</p>
                  </div>
                </div>
                <div className="single-listing-box fade_left">
                  <div className="listing-box-icon-wrap">
                    <Image
                      src={Expert}
                      alt=""
                      width={50}
                      height={50}
                    />
                  </div>
                  <div className="listing-box-info">
                    <h2>Expert Engineers</h2>
                    <p>There are many variations of passages of Lorem Ipsum available but the majority have suffered alternative</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};