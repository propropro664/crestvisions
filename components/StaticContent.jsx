'use client';

import Link from 'next/link';
import { ABOUT_PATH } from '@/config';

const StaticContent = ({ subTitle, mainTitle, content }) => {
  return (
    <div className="static-content pt-70 pb-70 ai-style-bg-color">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="section-title text-center text-anim">
              <span>{subTitle}</span>
              <h2>{mainTitle}</h2>
            </div>
          </div>
        </div>

  <div className="row mt-60 text-justify">
          <div className="content-wrapper">
            {content}

            <div className="read-more-wrapper d-flex justify-content-end">
              <Link href={ABOUT_PATH} className="common-btn">
                <span>
                  Learn More
                  <svg
                    width="15"
                    height="14"
                    viewBox="0 0 15 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.6875 7.71875L8.6875 12.7188C8.3125 13.125 7.65625 13.125 7.28125 12.7188C6.875 12.3438 6.875 11.6875 7.28125 11.3125L10.5625 8H1C0.4375 8 0 7.5625 0 7C0 6.46875 0.4375 6 1 6H10.5625L7.28125 2.71875C6.875 2.34375 6.875 1.6875 7.28125 1.3125C7.65625 0.90625 8.3125 0.90625 8.6875 1.3125L13.6875 6.3125C14.0938 6.6875 14.0938 7.34375 13.6875 7.71875Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .content-wrapper {
          position: relative;
          width: 100%;
        }

        .read-more-wrapper {
          margin-top: 1.5rem;
        }

        /* read-more wrapper spacing kept here; button uses global .common-btn */
      `}</style>
    </div>
  );
};

export default StaticContent;

