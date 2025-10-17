"use client";

import Link from 'next/link';
import Image from 'next/image'
import AppLogo from '../AppLogo';
import '@/styles/footer.css';
import PhoneLogo from '@/public/images/footer/phone-round.svg';
import {
  CONTACT_PATH,
  PRIVACY_POLICY,
  TERMS,
  CREST_VISIONS_CELL,
  WHATSAPP_NUMBER,
  ACC_BOOK_SRV_PATH,
  AUD_ASS_SRV_PATH,
  UAE_CORP_TAX_PATH,
  ADV_ANTI_MONEY_LAU_PATH,
  COMM_UAE_BIZ_PATH,
  ADV_BIZ_ADV_PATH,
  ABOUT_PATH,
  BLOG_PATH,
  CAREER_PATH,
  facebook,
  linkedin,
  youtube,
  instagram,
  tiktok,
  SERVICES_PATH
} from '@/config';

export default function Footer() {
  return (
    <>
      {/* =========================== | Footer pt.1 | =========================== */}
      <div className="footer-cta">
        <div className="container">
          <div className="row justify-content-between align-items-center">
            <div className="col-xl-4 col-lg-4 text-center text-lg-start">
              <AppLogo />
            </div>
            <div className="col-xl-8 col-lg-8 mobt-35">
              <div className="footer-three-address-wrap d-flex justify-content-center justify-content-lg-between align-items-center flex-column flex-lg-row">
                <div className="listing-box footer-social-listing-box">
                  <div className="single-listing-box align-items-center">
                    <div className="listing-box-icon-wrap">
                      <a href={`tel:${WHATSAPP_NUMBER}`}>
                        <Image src={PhoneLogo} alt="" width={55} height={55} />
                      </a>
                    </div>
                    <div className="listing-box-info">
                      <p className="text-white">
                        Need help?
                      </p>
                      <h2 className=" text-white"><a href={`tel:${WHATSAPP_NUMBER}`}>{CREST_VISIONS_CELL}</a></h2>
                    </div>
                  </div>
                </div>
                <ul className="site-social footer-three-social ms-lg-5 mt-4 mt-lg-0">
                  <li>Follow us:</li>
                  <li>
                    <Link href={facebook} target="_blank" rel="noopener noreferrer">
                      <i className="bi bi-facebook"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href={linkedin} target="_blank" rel="noopener noreferrer">
                      <i className="bi bi-linkedin"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href={instagram} target="_blank" rel="noopener noreferrer">
                      <i className="bi bi-instagram"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href={youtube} target="_blank" rel="noopener noreferrer">
                      <i className="bi bi-youtube"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href={tiktok} target="_blank" rel="noopener noreferrer">
                      <i className="bi bi-tiktok"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* /////////////////// | Footer pt.2 | //////////////// */}
      <section className="footer-area footer-area-three position-relative z-index-one">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-xl-6 col-lg-6 col-sm-12">
              <div className="footer-widget">
                <div className="footer-desc-wrap">
                  <h2 className="footer-title">Message from the Chairman</h2>
                  <p className="footer-desc mt-0 text-justify">
                    It is my privilege to introduce our firm, built on the values of quality, integrity, and trust. In today’s 
                    evolving UAE business environment, we remain committed to guiding our clients with clarity through taxation, 
                    accounting, and regulatory compliance.
                    <br />
                    <br />
                    Our mission is simple—to be more than advisors. We are partners dedicated to ensuring compliance, optimizing resources, 
                    and enabling sustainable growth. With the trust of our clients and the dedication of our team, we look forward to shaping a 
                    future of financial confidence and success together.

                  </p>
                </div>
              </div>
            </div>
            <div className="col-xl-2 col-lg-3 col-sm-6">
              <div className="footer-widget">
                <h2 className="footer-title">Explore</h2>
                <ul className="footer-list">
                  <li><Link href={ABOUT_PATH}>About Us</Link></li>
                  <li><Link href={SERVICES_PATH}>Services</Link></li>
                  <li><Link href={BLOG_PATH}>Blogs</Link></li>
                  <li><Link href={CAREER_PATH}>Carrers</Link></li>
                  <li><Link href={CONTACT_PATH}>Contact Us</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-xl-2 col-lg-3 col-sm-6">
              <div className="footer-widget">
                <h2 className="footer-title">Key Services</h2>
                <ul className="footer-list">
                  <li><Link href={ACC_BOOK_SRV_PATH}>Accounting</Link></li>
                  <li><Link href={AUD_ASS_SRV_PATH}>Auditing</Link></li>
                  <li><Link href={UAE_CORP_TAX_PATH}>UAE Taxations</Link></li>
                  <li><Link href={ADV_ANTI_MONEY_LAU_PATH}>AML Compliance</Link></li>
                  <li><Link href={COMM_UAE_BIZ_PATH}>UAE Company Setup</Link></li>
                  <li><Link href={ADV_BIZ_ADV_PATH}>Business Advisory</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-right-two-area">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div className="footer-right-wrap-two border-top-0">
                  <p>© Copyright 2025, All Rights Reserved by Crest Visions Chartered Accountants LLC</p>
                </div>
              </div>
              <div className="col-lg-6 mobt-24">
                <ul className="footer-right-page-list d-flex justify-content-lg-end align-items-center flex-wrap">
                  <li><Link href={TERMS}>Terms & Conditions</Link></li>
                  <li><Link href={PRIVACY_POLICY}>Privacy Policy</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
};