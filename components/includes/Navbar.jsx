"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { menuItems } from "@/db/menu";
import AppLogo from '../AppLogo';
import { facebook, linkedin, instagram, youtube, tiktok } from '@/config';
import '@/styles/menu-dropdown.css';
export default function Navbar() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState(null);
  
  const handleMenuEnter = (menuId) => {
    setActiveMenu(menuId);
  };

  const handleMenuLeave = () => {
    setActiveMenu(null);
  };

  const renderSubmenu = (items) => {
    return (
      <ul className="vertical-menu-list">
        {items.map((item) => (
          <li 
            key={item.id}
            className={`vertical-menu-item ${item.subMenu ? 'has-submenu' : ''} ${item.label === 'Tech' ? 'tech-submenu' : ''}`}
          >
            <Link href={item.href || "#"} className="dropdown-header-link">
              {item.label}
            </Link>
            {item.subMenu && (
              <div className="submenu-container">
                <div className="submenu-nested">
                  {renderSubmenu(item.subMenu)}
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <>
      {/* Desktop Menu */}
      <nav
        className="d-none d-lg-block navbar-expand-lg"
        style={{
          backgroundColor: "#242424",
          padding: "15px 10px",
          position: "sticky",
          top: 0,
          zIndex: 1000
        }}
      >
        <div className="container d-flex justify-content-between align-items-center">
          <Link href="/">
            <AppLogo />
          </Link>

          <div>
            <ul className="navbar-nav" style={{ gap: "10px" }}>
              <li className="nav-item">
                <Link 
                  href="/" 
                  className={`nav-link ${pathname === "/" ? "active" : ""}`}
                  style={{ 
                    color: pathname === "/" ? "#F44730" : "#fff", 
                    fontWeight: 600 
                  }}
                >
                  Home
                </Link>
              </li>
              
              {menuItems.filter(item => item.label !== "Home").map((menuItem) => (
                <li
                  key={menuItem.id}
                  className={`nav-item dropdown ${activeMenu === menuItem.id ? 'show' : ''}`}
                  onMouseEnter={() => handleMenuEnter(menuItem.id)}
                  onMouseLeave={handleMenuLeave}
                >
                  <Link
                    href={menuItem.href || "#"}
                    className={`nav-link ${pathname === menuItem.href ? "active" : ""}`}
                    style={{ 
                      color: pathname === menuItem.href ? "#F44730" : "#fff", 
                      fontWeight: 600,
                      padding: "8px 16px",
                    }}
                  >
                    {menuItem.label}
                  </Link>

                  {menuItem.subMenu && (
                    <div className="vertical-dropdown-menu">
                      {renderSubmenu(menuItem.subMenu)}
                    </div>
                  )}
                </li>
              ))}
            </ul>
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
      </nav>


      {/* // ============================ | Mobile Menu | ============================ */}
      <header className='d-block d-lg-none'>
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};