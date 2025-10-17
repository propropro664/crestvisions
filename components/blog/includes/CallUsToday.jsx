'use client';

import Link from 'next/link';
import Image from 'next/image';

import CTASvg from '@/public/images/blog/sidebar-cta.svg';

export default function CallUsToday() {
  return (
    <div className="single-sidebar p-0 border-0">
      <Link href="/contact-us">
        <Image src={CTASvg}
          alt=""
          width={411}
          height={380}
        />
      </Link>
    </div>
  )
};