"use client";

import React from "react";
import Link from "next/link";
import AppLogo from "@/components/AppLogo";

import { menuItems } from "@/db/menu";

export default function Navbar() {
  return (
    <header>
      <div className="menu-area menu-area-three position-absolute">
        <div className="container-xxl">
          <div className="row align-items-center">
            <div className="col-xl-3 col-lg-2 hamburger-menu position-relative">
              <div className="menu-logo-wrap">
                <Link href="/">
                  <AppLogo />
                </Link>
              </div>
            </div>
            <div className="col-xl-9 col-lg-10">
              <div className="nav-wrap d-flex justify-content-end align-items-center">
                <div className="mainmenu text-right">
                  <ul>
                    {menuItems.map((menu, index) => (
                      <li key={index} className={menu.subMenu ? "has-child-menu" : ""}>
                        <Link href={menu.href}>{menu.label}</Link>
                        {menu.subMenu && (
                          <ul>
                            {menu.subMenu.map((sub, subIndex) => (
                              <li key={subIndex} className={sub.subMenu ? "has-child-menu" : ""}>
                                <Link href={sub.href}>{sub.label}</Link>
                                {sub.subMenu && (
                                  <ul>
                                    {sub.subMenu.map((nested, nestedIndex) => (
                                      <li key={nestedIndex}>
                                        <Link href={nested.href}>{nested.label}</Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>

                  <div className="menu-btn-wrap flex-shrink-0 d-lg-none pb-5">
                    <Link className="common-btn border-radius-none ms-3 mt-4" href="/contact-us">
                      <span>
                        Contact Us
                        <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M13.6875 7.71875L8.6875 12.7188C8.3125 13.125 7.65625 13.125 7.28125 12.7188C6.875 12.3438 6.875 11.6875 7.28125 11.3125L10.5625 8H1C0.4375 8 0 7.5625 0 7C0 6.46875 0.4375 6 1 6H10.5625L7.28125 2.71875C6.875 2.34375 6.875 1.6875 7.28125 1.3125C7.65625 0.90625 8.3125 0.90625 8.6875 1.3125L13.6875 6.3125C14.0938 6.6875 14.0938 7.34375 13.6875 7.71875Z" fill="currentColor" />
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>

                <div className="menu-btn-wrap flex-shrink-0 d-none d-lg-block">
                  <Link className="common-btn border-radius-none" href="/contact-us">
                    <span>
                      Contact Us
                      <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13.6875 7.71875L8.6875 12.7188C8.3125 13.125 7.65625 13.125 7.28125 12.7188C6.875 12.3438 6.875 11.6875 7.28125 11.3125L10.5625 8H1C0.4375 8 0 7.5625 0 7C0 6.46875 0.4375 6 1 6H10.5625L7.28125 2.71875C6.875 2.34375 6.875 1.6875 7.28125 1.3125C7.65625 0.90625 8.3125 0.90625 8.6875 1.3125L13.6875 6.3125C14.0938 6.6875 14.0938 7.34375 13.6875 7.71875Z" fill="currentColor" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};