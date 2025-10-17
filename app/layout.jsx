import "bootstrap/dist/css/bootstrap.min.css";
import 'boxicons/css/boxicons.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Geist, Geist_Mono } from "next/font/google";

// Styles import
import "@/styles/globals.css";
import "@/styles/globals.scss";
import "@/styles/meanmenu.min.css";
import "@/styles/responsive.css";
import "@/styles/whyUs.css";
import "@/styles/title-overrides.css";
import "@/styles/section-spacing.css";
import "@/styles/blog-overrides.css";
import "@/styles/navbar-overrides.css";
import "@/styles/navbar-new.css";
import "@/styles/submenu-fix.css";
import "@/styles/menu-display.css";
import "@/styles/techServices.css";
import "@/styles/shared/cards.css";
import "@/styles/serviceBenefit.css";
import "@/styles/serviceGrid.css";

// Components import
import Navbar from "@/components/includes/Navbar";
import Footer from "@/components/includes/Footer";
import BootstrapClient from "@/components/BootstrapClient";
import JqueryClient from "@/components/JqueryClient";
import MeanMenuClient from "@/components/MeanMenuClient";
import MainJsClient from "@/components/MainJsClient";
import ViewPortJQueryClient from "@/components/ViewPortJQueryClient";
import SplitTextClient from '@/components/SplitTextClient';
import CustomCursor from "@/components/CustomCursor";
import PreLoader from "@/components/PreLoader";
import WhatsappLogo from "@/components/WhatsappLogo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Crest Visions",
  description: "Discover the innovative business solutions offered by Crest Visions. We provide expert consulting services to help your business grow and succeed in the UAE market.",
  keywords: [
    "Crest Visions",
    "business solutions",
    "consulting services",
    "UAE market",
    "Dubai market",
    "business growth",
    "expert consulting",
    "innovation",
    "success",
    "Commercial Services",
    "UAE business setup consultants",
    "Free zone company formation in UAE",
    "PRO services in Dubai",
    "Local sponsorship services UAE",
    "Finance Services",
    "Accounting and bookkeeping services in UAE",
    "ERP solutions for small businesses",
    "Internal audit services Dubai",
    "Tax Services",
    "Corporate tax registration UAE",
    "VAT Return filing services",
    "Excise tax consultancy in UAE",
    "Advisory Services",
    "Business valuation experts UAE",
    "CFO outsourcing services",
    "Mergers and acquisitions advisory Dubai",
    "Tech Services",
    "Custom web app development",
    "Mobile app development services UAE",
    "AI and machine learning solutions",
    "Professional SEO services Dubai"
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <CustomCursor />
        <PreLoader />

        <Navbar />
        {children}
        <WhatsappLogo />
        <Footer />

        <BootstrapClient />
        <JqueryClient />
        <ViewPortJQueryClient />
        <SplitTextClient />
        <MainJsClient />
        <MeanMenuClient />
      </body>
    </html>
  );
};