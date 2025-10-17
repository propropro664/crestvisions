"use client";

import Link from "next/link";
import TaxServiceTable from "@/components/ServiceTable";
import { taxSrvTitle, taxSrvDesc, taxSrvColumns, taxSrvRows } from "@/db/general";
import "@/styles/services.css";
import { 
  COMM_UAE_BIZ_PATH,
  COMM_OTHERS_PATH,
  ACC_BOOK_SRV_PATH,
  ERP_SOL_SRV_PATH,
  AUD_ASS_SRV_PATH,
  UAE_CORP_TAX_PATH,
  VAT_PATH,
  EXC_TAX_PATH,
  OTHER_TAX_PATH,
  ADV_BIZ_ADV_PATH,
  ADV_ANTI_MONEY_LAU_PATH,
  WEB_MNG_PATH,
  MOB_MNG_PATH,
  AI_ML_PATH,
  SCL_MDA_PATH,
  GGL_ADS_PATH,
  SEO_PATH
} from "@/config";

export default function ServicesPage() {
  return (
    <>
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="services-title">
              <span>Services</span>
              <h3>Explore our offerings by category</h3>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="service-card">
              <h4>Commercial</h4>
              <ul className="list-unstyled mt-3">
                <li><Link href={COMM_UAE_BIZ_PATH}>UAE Business Setup</Link></li>
                <li><Link href={COMM_OTHERS_PATH}>Others</Link></li>
              </ul>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="service-card">
              <h4>Finance</h4>
              <ul className="list-unstyled mt-3">
                <li><Link href={ACC_BOOK_SRV_PATH}>Accounting & Bookkeeping</Link></li>
                <li><Link href={ERP_SOL_SRV_PATH}>ERP Solutions</Link></li>
                <li><Link href={AUD_ASS_SRV_PATH}>Audit & Assurance</Link></li>
              </ul>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="service-card">
              <h4>Tax</h4>
              <ul className="list-unstyled mt-3">
                <li><Link href={UAE_CORP_TAX_PATH}>UAE Corporate Tax</Link></li>
                <li><Link href={VAT_PATH}>Value Added Tax</Link></li>
                <li><Link href={EXC_TAX_PATH}>Excise Tax</Link></li>
                <li><Link href={OTHER_TAX_PATH}>Others</Link></li>
              </ul>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="service-card">
              <h4>Advisory</h4>
              <ul className="list-unstyled mt-3">
                <li><Link href={ADV_BIZ_ADV_PATH}>Business Advisory</Link></li>
                <li><Link href={ADV_ANTI_MONEY_LAU_PATH}>Anti-Money Laundering</Link></li>
              </ul>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="service-card">
              <h4>Tech</h4>
              <ul className="list-unstyled mt-3">
                <li><Link href={WEB_MNG_PATH}>Web Development</Link></li>
                <li><Link href={MOB_MNG_PATH}>Mobile App Development</Link></li>
                <li><Link href={AI_ML_PATH}>AI/ML</Link></li>
                <li><Link href={SCL_MDA_PATH}>Digital Branding</Link></li>
                <li><Link href={GGL_ADS_PATH}>Google Ads - PPC</Link></li>
                <li><Link href={SEO_PATH}>Search Engine Optimization</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Tax Services Table */}
      <div className="container mt-5">
        <TaxServiceTable
          title={taxSrvTitle}
          desc={taxSrvDesc}
          rows={taxSrvRows}
          columns={taxSrvColumns}
        />
      </div>
    </>
  );
};

