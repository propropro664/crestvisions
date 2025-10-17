import Link from "next/link";

import {
  facebook,
  linkedin,
  youtube,
  instagram,
  tiktok
} from '@/config';

export default function SocialMedia() {
  return (
    <div className="row mt-60">
      <div className="col-sm-6">
        <ul className="site-social details-share">
          <li className="color-1">
            <Link href={facebook} target="_blank">
              <i className="bi bi-facebook"></i>
            </Link>
          </li>
          <li className="color-2">
            <Link href={linkedin} target="_blank">
              <i className="bi bi-linkedin"></i>
            </Link>
          </li>
          <li className="color-3">
            <Link href={instagram} target="_blank">
              <i className="bi bi-instagram"></i>
            </Link>
          </li>
          <li className="color-4">
            <Link href={youtube} target="_blank">
              <i className="bi bi-youtube"></i>
            </Link>
          </li>
          <li className="color-5">
            <Link href={tiktok} target="_blank">
              <i className="bi bi-tiktok"></i>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};