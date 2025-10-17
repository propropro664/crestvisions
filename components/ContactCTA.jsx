"use client";

import Link from 'next/link';
import { CONTACT_PATH } from '@/config';

export default function ContactCTA() {

  return (
    <div className="container pb-60">
      <div className="row justify-content-center align-items-center">
        <div className="col-lg-8 text-center">
          <div className="card shadow-lg border-0 rounded-3 p-5">
            <div className="card-body">
              <h3 className="display-4 mb-3 fw-bold">
                Ready to Transform Your Business?
              </h3>
              <div className="menu-btn-wrap flex-shrink-0">
                <Link className="common-btn border-radius-none" href={CONTACT_PATH}>
                  <span>
                    Get a Quote
                    <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13.6875 7.71875L8.6875 12.7188C8.3125 13.125 7.65625 13.125 7.28125 12.7188C6.875 12.3438 6.875 11.6875 7.28125 11.3125L10.5625 8H1C0.4375 8 0 7.5625 0 7C0 6.46875 0.4375 6 1 6H10.5625L7.28125 2.71875C6.875 2.34375 6.875 1.6875 7.28125 1.3125C7.65625 0.90625 8.3125 0.90625 8.6875 1.3125L13.6875 6.3125C14.0938 6.6875 14.0938 7.34375 13.6875 7.71875Z" fill="currentColor" />
                    </svg>
                  </span>
                </Link>
              </div>

              <div className="row justify-content-center text-center mt-4">
                <div className="col-md-4">
                  <div className="d-flex align-items-center justify-content-center mb-2">
                    <i className="bi bi-clock text-success me-2"></i>
                    <span>24/7 Support</span>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="d-flex align-items-center justify-content-center mb-2">
                    <i className="bi bi-shield-check text-success me-2"></i>
                    <span>Free Consultation</span>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="d-flex align-items-center justify-content-center mb-2">
                    <i className="bi bi-people text-success me-2"></i>
                    <span>Expert Team</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};