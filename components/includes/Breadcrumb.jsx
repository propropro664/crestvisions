'use client';

// React imports
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

// Utils
import truncateStrHelper from '@/utils/truncateStrHelper';

// Images
import BreadShape from '@/public/images/breadcrumb/breadcrumb-sp.png';
import BCSeprator from '@/public/images/breadcrumb/bc-seprator.svg';

const Breadcrumb = () => {
  const paths = usePathname() || '';
  const pathNames = paths.split('/').filter(path => path);

  const formatTitle = (text) => {
    return text.replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
  };

  const title = formatTitle(pathNames[pathNames.length - 1] || 'Home');

  return (
    <div className="breadcrumb-area bg-color-black position-relative z-index-one">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="breadcrumb-info text-center">
              <h1>{truncateStrHelper(title)}</h1>
              <p>
                <Link href="/">Home</Link>
                {pathNames.map((link, index) => {
                  let href = `/${pathNames.slice(0, index + 1).join('/')}`;
                  let formattedLink = formatTitle(link);
                  return (
                    <React.Fragment key={index}>
                      <span style={{ margin: '0 10px' }}>
                        <Image src={BCSeprator} alt="/" width={9} height={13} />
                      </span>
                      <Link href={href}>{truncateStrHelper(formattedLink)}</Link>
                    </React.Fragment>
                  );
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
      <Image className="position-absolute z-index-minus-one start-0 bottom-0" src={BreadShape} alt="" />
    </div>
  );
};

export default Breadcrumb;