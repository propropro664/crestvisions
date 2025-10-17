import {
  ABOUT_PATH,
  ACC_BOOK_SRV_PATH,
  ADV_ANTI_MONEY_LAU_PATH,
  ADV_BIZ_ADV_PATH,
  AI_ML_PATH,
  AUD_ASS_SRV_PATH,
  BLOG_PATH,
  CAREER_PATH,
  COMM_OTHERS_PATH,
  COMM_UAE_BIZ_PATH,
  DGTL_BDG_PATH,
  EMAIL_MKT_PATH,
  ERP_SOL_SRV_PATH,
  EXC_TAX_PATH,
  GGL_ADS_PATH,
  MOB_MNG_PATH,
  OTHER_TAX_PATH,
  SCL_MDA_PATH,
  SEO_PATH,
  UAE_CORP_TAX_PATH,
  VAT_PATH,
  WEB_MNG_PATH,
  SERVICES_PATH,
  CONTACT_PATH
} from "@/config";

export const menuItems = [
  {
    id: 1,
    label: "Home",
    href: "/"
  },
  {
    id: 2,
    label: "Services",
    href: SERVICES_PATH,
    subMenu: [
      {
        id: 1,
        label: "Commercial",
        href: COMM_UAE_BIZ_PATH,
        subMenu: [
          {
            id: 1,
            label: "UAE Business Setup",
            href: COMM_UAE_BIZ_PATH,
            subMenu: [
              { id: 1, label: "Free Zones Company Formation", href: COMM_UAE_BIZ_PATH },
              { id: 2, label: "Mainland Company Formation", href: COMM_UAE_BIZ_PATH },
              { id: 3, label: "PRO Services", href: COMM_UAE_BIZ_PATH },
              { id: 4, label: "Local Sponsorship Service", href: COMM_UAE_BIZ_PATH },
            ],
          },
          {
            id: 2,
            label: "Others",
            href: COMM_OTHERS_PATH,
            subMenu: [
              { id: 1, label: "Bank Account Assistance", href: COMM_OTHERS_PATH },
              { id: 2, label: "Commercial Contracts", href: COMM_OTHERS_PATH },
              { id: 3, label: "ISO Certifications", href: COMM_OTHERS_PATH },
              { id: 4, label: "Customs Registration", href: COMM_OTHERS_PATH },
              { id: 5, label: "Intellectual Property", href: COMM_OTHERS_PATH },
            ],
          },
        ],
      },
      {
        id: 2,
        label: "Finance",
        href: ACC_BOOK_SRV_PATH,
        subMenu: [
          {
            id: 1,
            label: "Accounting & Bookkeeping",
            href: ACC_BOOK_SRV_PATH,
            subMenu: [
              { id: 1, label: "Monthly Bookkeeping", href: ACC_BOOK_SRV_PATH },
              { id: 2, label: "Supervision of Accounts", href: ACC_BOOK_SRV_PATH },
              { id: 3, label: "ERP Implementations", href: ACC_BOOK_SRV_PATH },
              { id: 4, label: "Backlog Accounting Work", href: ACC_BOOK_SRV_PATH },
              { id: 5, label: "Financial Reporting & Analysis", href: ACC_BOOK_SRV_PATH },
              { id: 6, label: "Stock Verifications", href: ACC_BOOK_SRV_PATH },
              { id: 7, label: "Payroll Management", href: ACC_BOOK_SRV_PATH },
              { id: 8, label: "Fixed Asset Management", href: ACC_BOOK_SRV_PATH },
              { id: 9, label: "Accounts Receivable Management", href: ACC_BOOK_SRV_PATH },
              { id: 10, label: "Accounts Payable Management", href: ACC_BOOK_SRV_PATH },
              { id: 11, label: "MIS Reporting", href: ACC_BOOK_SRV_PATH },
            ],
          },
          {
            id: 2,
            label: "ERP Solutions",
            href: ERP_SOL_SRV_PATH,
            subMenu: [
              { id: 1, label: "Point of Sales (POS)", href: ERP_SOL_SRV_PATH },
              { id: 2, label: "CRM Solutions", href: ERP_SOL_SRV_PATH },
              { id: 3, label: "HR & Payroll Solutions", href: ERP_SOL_SRV_PATH },
              { id: 4, label: "Inventory Solutions", href: ERP_SOL_SRV_PATH },
              { id: 5, label: "Accounting Software", href: ERP_SOL_SRV_PATH },
              { id: 6, label: "Payment Gateways Integrations", href: ERP_SOL_SRV_PATH },
              { id: 7, label: "Networking & User Management", href: ERP_SOL_SRV_PATH },
              { id: 8, label: "Data Base Management", href: ERP_SOL_SRV_PATH },
            ],
          },
          {
            id: 3,
            label: "Audit & Assurance",
            href: AUD_ASS_SRV_PATH,
            subMenu: [
              { id: 1, label: "Internal Audits", href: AUD_ASS_SRV_PATH },
              { id: 2, label: "Financial Statement Audit", href: AUD_ASS_SRV_PATH },
              { id: 3, label: "Due Diligence", href: AUD_ASS_SRV_PATH },
              { id: 4, label: "Fraud Investigation", href: AUD_ASS_SRV_PATH },
              { id: 5, label: "IFRS Advisory", href: AUD_ASS_SRV_PATH },
              { id: 6, label: "Information Systems Audit", href: AUD_ASS_SRV_PATH },
              { id: 7, label: "Budgeting & Forecasting", href: AUD_ASS_SRV_PATH },
              { id: 8, label: "Supply Chain Issues", href: AUD_ASS_SRV_PATH },
              { id: 9, label: "Company Liquidation", href: AUD_ASS_SRV_PATH },
              { id: 10, label: "ICV Audit Service", href: AUD_ASS_SRV_PATH },
            ],
          },
        ],
      },
      {
        id: 3,
        label: "Tax",
        href: UAE_CORP_TAX_PATH,
        subMenu: [
          {
            id: 1,
            label: "UAE Corporate Tax",
            href: UAE_CORP_TAX_PATH,
            subMenu: [
              { id: 1, label: "Corporate Tax Registration", href: UAE_CORP_TAX_PATH },
              { id: 2, label: "Tax Return Filing", href: UAE_CORP_TAX_PATH },
              { id: 3, label: "Amendments & Record Update", href: UAE_CORP_TAX_PATH },
              { id: 4, label: "TRN De-registration", href: UAE_CORP_TAX_PATH },
              { id: 5, label: "Installment & Waivers Support", href: UAE_CORP_TAX_PATH },
              { id: 6, label: "Penalty Re-consideration", href: UAE_CORP_TAX_PATH },
              { id: 7, label: "Transfer Pricing Rules", href: UAE_CORP_TAX_PATH },
              { id: 8, label: "Corporate Tax Health Check", href: UAE_CORP_TAX_PATH },
              { id: 9, label: "Tax Audit Support", href: UAE_CORP_TAX_PATH },
              { id: 10, label: "Voluntary Disclosure", href: UAE_CORP_TAX_PATH }
            ]
          },
          {
            id: 2,
            label: "Value Added Tax",
            href: VAT_PATH,
            subMenu: [
              { id: 1, label: "VAT Registration", href: VAT_PATH },
              { id: 2, label: "VAT Return Filing", href: VAT_PATH },
              { id: 3, label: "Amendments & Record Updation", href: VAT_PATH },
              { id: 4, label: "TRN De-registration", href: VAT_PATH },
              { id: 5, label: "VAT Refunds", href: VAT_PATH },
              { id: 6, label: "Special Refunds - UAE Nationals", href: VAT_PATH },
              { id: 7, label: "Customs TRN Linking", href: VAT_PATH },
              { id: 8, label: "VAT Health Check", href: VAT_PATH },
              { id: 9, label: "Voluntary Disclosure", href: VAT_PATH },
              { id: 10, label: "VAT Consultancy", href: VAT_PATH }
            ]
          },
          {
            id: 3,
            label: "Excise Tax",
            href: EXC_TAX_PATH,
            subMenu: [
              { id: 1, label: "Excise Tax Registration", href: EXC_TAX_PATH },
              { id: 2, label: "Excise Tax Returns", href: EXC_TAX_PATH },
              { id: 3, label: "Excise Products Registration", href: EXC_TAX_PATH },
              { id: 4, label: "Excise Refunds", href: EXC_TAX_PATH },
              { id: 5, label: "Tax Computations", href: EXC_TAX_PATH },
              { id: 6, label: "Designated Zone Compliance", href: EXC_TAX_PATH }
            ]
          },
          {
            id: 4,
            label: "Others",
            href: OTHER_TAX_PATH,
            subMenu: [
              { id: 1, label: "Important Deadlines", href: OTHER_TAX_PATH },
              { id: 2, label: "Tax Residency Certificate", href: OTHER_TAX_PATH },
              { id: 3, label: "Tax Agent Services", href: OTHER_TAX_PATH },
              { id: 4, label: "ESR Support", href: OTHER_TAX_PATH },
              { id: 5, label: "International Taxation", href: OTHER_TAX_PATH }
            ]
          }
        ]
      },
      {
        id: 4,
        label: "Advisory",
        href: ADV_BIZ_ADV_PATH,
        subMenu: [
          {
            id: 1,
            label: "Business Advisory",
            href: ADV_BIZ_ADV_PATH,
            subMenu: [
              { id: 1, label: "Business Valuations", href: ADV_BIZ_ADV_PATH },
              { id: 2, label: "CFO Services", href: ADV_BIZ_ADV_PATH },
              { id: 3, label: "Mergers & Acquisitions", href: ADV_BIZ_ADV_PATH },
              { id: 4, label: "Corporate Finance Assistance", href: ADV_BIZ_ADV_PATH },
              { id: 5, label: "Feasibility Studies", href: ADV_BIZ_ADV_PATH },
              { id: 6, label: "Business Plan", href: ADV_BIZ_ADV_PATH },
              { id: 7, label: "Trade Policies", href: ADV_BIZ_ADV_PATH },
              { id: 8, label: "IT Advisory & Risk Management", href: ADV_BIZ_ADV_PATH },
              { id: 9, label: "Business Restructuring", href: ADV_BIZ_ADV_PATH },
              { id: 10, label: "SOPs Manual", href: ADV_BIZ_ADV_PATH }
            ]
          },
          {
            id: 2,
            label: "Anti-Money Laundering",
            href: ADV_ANTI_MONEY_LAU_PATH,
            subMenu: [
              { id: 1, label: "GOAML Registration", href: ADV_ANTI_MONEY_LAU_PATH },
              { id: 2, label: "AML Policies Manual", href: ADV_ANTI_MONEY_LAU_PATH },
              { id: 3, label: "AML Reporting", href: ADV_ANTI_MONEY_LAU_PATH },
              { id: 4, label: "KYC Documentation", href: ADV_ANTI_MONEY_LAU_PATH }
            ]
          }
        ]
      },
      {
        id: 5,
        label: "Tech",
        href: WEB_MNG_PATH,
        subMenu: [
          {
            id: 2,
            label: "Web Development",
            href: WEB_MNG_PATH,
            subMenu: [
              { id: 1, label: "Custom Web Apps", href: WEB_MNG_PATH },
              { id: 2, label: "E-Commerce Website", href: WEB_MNG_PATH },
              { id: 3, label: "UI/UX", href: WEB_MNG_PATH },
              { id: 4, label: "Architecture", href: WEB_MNG_PATH },
              { id: 5, label: "Frontend Development", href: WEB_MNG_PATH },
              { id: 6, label: "Backend Development", href: WEB_MNG_PATH },
              { id: 7, label: "Unit Testing", href: WEB_MNG_PATH },
              { id: 8, label: "Deployment & Hosting", href: WEB_MNG_PATH },
            ]
          },
          {
            id: 3,
            label: "Mobile App Development",
            href: MOB_MNG_PATH,
            subMenu: [
              { id: 10, label: "Android App Development", href: MOB_MNG_PATH },
              { id: 9, label: "Mobile App Design", href: MOB_MNG_PATH },
              { id: 8, label: "iOS App Development", href: MOB_MNG_PATH },
              { id: 1, label: "Mobile App Consulting", href: MOB_MNG_PATH },
              { id: 2, label: "Mobile App Development", href: MOB_MNG_PATH },
              { id: 4, label: "Quality Assurance", href: MOB_MNG_PATH },
              { id: 5, label: "Mobile App Integrations", href: MOB_MNG_PATH },
              { id: 6, label: "App Modernization", href: MOB_MNG_PATH },
              { id: 7, label: "Post-maintenance Support", href: MOB_MNG_PATH }
            ]
          },
          {
            id: 1,
            label: "AI/ML",
            href: AI_ML_PATH,
            subMenu: [
              { id: 1, label: "Fintech", href: AI_ML_PATH },
              { id: 2, label: "Healthcare & Life Sciences", href: AI_ML_PATH },
              { id: 3, label: "Retail & Distribution", href: AI_ML_PATH },
              { id: 4, label: "Banking", href: AI_ML_PATH },
              { id: 5, label: "Supply Chain", href: AI_ML_PATH },
              { id: 6, label: "Education", href: AI_ML_PATH },
              { id: 7, label: "Chatbot", href: SCL_MDA_PATH },
            ]
          },
          {
            id: 5,
            label: "Digital Branding",
            href: SCL_MDA_PATH,
            subMenu: [
              { id: 1, label: "Content Creation", href: SCL_MDA_PATH },
              { id: 2, label: "Social Videos Creation", href: SCL_MDA_PATH },
              { id: 3, label: "UGC Management", href: SCL_MDA_PATH },
              { id: 4, label: "Social Accounts", href: SCL_MDA_PATH },
              { id: 5, label: "Awareness Campaigns", href: SCL_MDA_PATH },
              { id: 6, label: "Lead Generation Campaigns", href: SCL_MDA_PATH },
              { id: 7, label: "Calendar Creation", href: SCL_MDA_PATH },
              
              { id: 9, label: "Bussiness Profile & Logos", href: DGTL_BDG_PATH },
              // { id: 10, label: "Business Profile", href: DGTL_BDG_PATH },
              
              // { id: 11, label: "Newsletters Emails", href: EMAIL_MKT_PATH },
              // { id: 12, label: "Promotional Emails", href: EMAIL_MKT_PATH },
              // { id: 13, label: "Email Surveys", href: EMAIL_MKT_PATH },
              { id: 14, label: "Email Campaigns", href: EMAIL_MKT_PATH }
            ]
          },
          {
            id: 4,
            label: "Google Ads - PPC",
            href: GGL_ADS_PATH,
            subMenu: [
              { id: 1, label: "Application Ads", href: GGL_ADS_PATH },
              { id: 2, label: "Display Ads", href: GGL_ADS_PATH },
              { id: 3, label: "PPC Campaigns", href: GGL_ADS_PATH },
              { id: 4, label: "Shopping Ads", href: GGL_ADS_PATH },
              { id: 5, label: "Reports & Analytics", href: GGL_ADS_PATH }
            ]
          },
          {
            id: 7,
            label: "Search Engine Optimization",
            href: SEO_PATH,
            subMenu: [
              { id: 1, label: "On-page SEO", href: SEO_PATH },
              { id: 2, label: "Off-page SEO", href: SEO_PATH },
              { id: 3, label: "Local SEO", href: SEO_PATH },
              { id: 4, label: "E-commerce SEO", href: SEO_PATH },
              { id: 5, label: "Hashtag Research", href: SEO_PATH }
            ]
          },
        ]
      },
    ],
  },
  {
    id: 8,
    label: "About Us",
    href: ABOUT_PATH,
  },
  {
    id: 9,
    label: "Blogs",
    href: BLOG_PATH,
  },
  {
    id: 10,
    label: "Career",
    href: CAREER_PATH,
  },
   {
    id: 11,
    label: "Contact Us",
    href: CONTACT_PATH,
  },
];
