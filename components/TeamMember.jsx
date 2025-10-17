"use client";

import Image from 'next/image';

import Mem1 from "@/public/images/team-member/team-three-1.png";
import Mem2 from "@/public/images/team-member/team-three-2.png";
import Mem3 from "@/public/images/team-member/team-three-3.png";
import Mem4 from "@/public/images/team-member/team-three-4.png";

export default function TeamMember() {
  return (
    <section className="team-two-area pb-96">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title-two text-center text-anim">
              <h2>team <span>members</span></h2>
            </div>
          </div>
        </div>
        <div className="row mt-60 justify-content-center team-row">
          <div className="col-xl-3 col-lg-3 col-md-6 team-grid fade_left">
            <div className="team-two-box team-three-box overflow-hidden">
              <div className="team-two-img-wrap overflow-hidden position-relative">
                <a href="team-details.html">
                  <Image
                    src={Mem1}
                    alt=""
                    className="w-100"
                    width={612}
                    height={674}
                  />
                </a>
              </div>
              <div className="team-two-info">
                <p>UI UX Designer</p>
                <h2><a href="team-details.html">Devon Lane</a></h2>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-3 col-md-6 team-grid fade_left">
            <div className="team-two-box team-three-box overflow-hidden">
              <div className="team-two-img-wrap overflow-hidden position-relative">
                <a href="team-details.html">
                  <Image
                    src={Mem2}
                    alt=""
                    className="w-100"
                    width={612}
                    height={674}
                  />
                </a>
              </div>
              <div className="team-two-info">
                <p>UI UX Designer</p>
                <h2><a href="team-details.html">Devon Lane</a></h2>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-3 col-md-6 team-grid fade_left">
            <div className="team-two-box team-three-box overflow-hidden">
              <div className="team-two-img-wrap overflow-hidden position-relative">
                <a href="team-details.html">
                  <Image
                    src={Mem3}
                    alt=""
                    className="w-100"
                    width={612}
                    height={674}
                  />
                </a>
              </div>
              <div className="team-two-info">
                <p>UI UX Designer</p>
                <h2><a href="team-details.html">Albert Flores</a></h2>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-3 col-md-6 team-grid fade_left">
            <div className="team-two-box team-three-box overflow-hidden">
              <div className="team-two-img-wrap overflow-hidden position-relative">
                <a href="team-details.html">
                  <Image
                    src={Mem4}
                    alt=""
                    className="w-100"
                    width={612}
                    height={674}
                  />
                </a>
              </div>
              <div className="team-two-info">
                <p>UI UX Designer</p>
                <h2><a href="team-details.html">Kristin Watson</a></h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
};

