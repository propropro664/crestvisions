import Ab2 from "@/public/images/about/about-img-2.png";
import {
  ACC_BOOK_SRV_PATH,
  ADV_ANTI_MONEY_LAU_PATH,
  ADV_BIZ_ADV_PATH,
  AUD_ASS_SRV_PATH,
  COMM_UAE_BIZ_PATH,
  DGTL_BDG_PATH,
  UAE_CORP_TAX_PATH
} from "@/config";

import TaxAgentServices from "@/public/images/svg/tax-agent-services.svg";
import TaxRegistration from "@/public/images/svg/tax-registration.svg";
import TaxReturnFiling from "@/public/images/svg/tax-return-filing.svg";
import FinancialStatement from "@/public/images/svg/financial-statement.svg";
import InternalAudit from "@/public/images/svg/internal-audit.svg";
import PayrollManagement from "@/public/images/svg/payroll-management.svg";
import RecordUpdate from "@/public/images/svg/record-update.svg";
import VatReturnFiling from "@/public/images/svg/vat-return-filing.svg";

import WhyChooseUs from "@/public/images/Chose us/why chose us.png";
import IndusWeSrv from "@/public/images/general/indus-we-srv.svg";

import AboutUsHero from "@/public/images/about/about-us-hero.svg";

import AboutMission from "@/public/images/about/about-mission.svg";
import AboutVision from "@/public/images/about/about-vision.svg";
import AboutValues from "@/public/images/about/about-values.svg";

import img1 from '@/public/images/blog/classic-1.png';

import Gal1 from '@/public/images/gallery/1-bookkeeping.jpg';
import Gal2 from '@/public/images/gallery/2-Auditing.webp';
import Gal3 from '@/public/images/gallery/3-UAETAX.png';
import Gal4 from '@/public/images/gallery/4-AML.jpg';
import Gal5 from '@/public/images/gallery/5-UAE.webp';
import Gal6 from '@/public/images/gallery/6-Digital.jpg';

// ============================ | About Us | ============================
export const aboutUs = {
  title: "Empowering Businesses to Grow with Confidence",
  subtitle: "About Crest Visions",
  description: (
    <>
      <p className="fs-17 mb-3">
        Crest Visions is a leading business solutions provider in the UAE, helping companies establish, manage, and scale seamlessly.<br />
        Our team of experts delivers end-to-end services from accounting, taxation, and compliance to business setup, advisory, and digital transformation.
      </p>

      <p className="fs-17 mb-3">
        With a strong focus on quality, innovation, and compliance, we empower businesses to achieve sustainable growth through strategic insight and technology-driven solutions.<br />
        Partner with us to turn your business vision into measurable success.
      </p>

    </>
  ),
  listItems: [
    "Accounting and Bookkeeping",
    "UAE Taxation",
    "AML Compliance",
    "UAE Business Setup",
    "Financial Audits and Due Diligence",
    "Financial Reporting and Forecasting",
    "Digital Transformation & Tech Solutions"
  ],
  imgSrc: AboutUsHero,
  imgAlt: "About Image",
  yearsOfExperience: 15
};

export const aboutUsOurs = [
  {
    id: 1,
    image: AboutMission,
    imageAlt: "History Image 1",
    subtitle: "Our Mission",
    title: "Commitment",
    description: "Our mission is to provide our clients with timely, accurate, and effective solutions that support their business growth and long-term financial goals. We also understand the unique needs of businesses operating in the UAE and tailor our services to meet local regulatory requirements.",
    listing: [
      {
        title: "Mission Statement",
        text: "To provide clients with timely, accurate, and effective solutions.",
      },
      {
        title: "Focus",
        text: "Tailored services to meet local regulatory requirements in the UAE.",
      },
      {
        title: "Client Support",
        text: "Supporting business growth and long-term financial goals.",
      },
      {
        title: "Regulatory Compliance",
        text: "Adhering to local regulations for businesses in the UAE.",
      },
    ],
  },
  {
    id: 2,
    image: AboutVision,
    imageAlt: "History Image 2",
    subtitle: "Our Vision",
    title: "Strategic Goal",
    description: "Our vision is to become one of the trusted partners for the corporate sector, delivering excellence in financial and corporate solutions.",
    listing: [
      {
        title: "Goal",
        text: "To be a trusted partner for the corporate sector.",
      },
      {
        title: "Commitment",
        text: "Delivering excellence in financial and corporate solutions.",
      },
      {
        title: "Corporate Focus",
        text: "Catering to the corporate sector with tailored services.",
      },
      {
        title: "Excellence",
        text: "Striving for excellence in every solution we provide.",
      },
    ],
  },
  {
    id: 3,
    image: AboutValues,
    imageAlt: "History Image 3",
    subtitle: "Our Core Values",
    title: "Guiding Principles",
    description: "Our core values reflect our commitment to integrity, excellence, innovation, and being client-centric.",
    listing: [
      {
        title: "Integrity",
        text: "We uphold transparency and trust in every transaction.",
      },
      {
        title: "Excellence",
        text: "Committed to delivering high-quality services.",
      },
      {
        title: "Innovation",
        text: "Leveraging technology for smarter business solutions.",
      },
      {
        title: "Client-Centric",
        text: "Ensuring customer satisfaction through tailored solutions.",
      },
    ],
  },
];

export const aboutUsWhyUs = {
  title: "Why Choose Us?",
  desc: "Expert solutions fo your business",
  benefits: [
    { icon: TaxAgentServices, title: "Expert Knowledge & Industry Expertise", description: "Certified professionals ensuring trusted management of your financial operations." },
    { icon: FinancialStatement, title: "Tailored Solutions for Your Business", description: "Customized accounting and tax solutions for your business's unique needs." },
    { icon: TaxRegistration, title: "Comprehensive Tax Compliance", description: "Ensuring compliance with UAE tax regulations to optimize your tax position." },
    { icon: PayrollManagement, title: "Cost-Effective Services", description: "Outsource to reduce costs while accessing professional services." },
    { icon: RecordUpdate, title: "Time-Saving Efficiency", description: "We handle accounting and tax tasks, freeing up time for business growth." },
    { icon: InternalAudit, title: "Up-to-Date Knowledge of Regulations", description: "Staying current with accounting and tax laws to ensure compliance." },
    { icon: FinancialStatement, title: "Transparent and Accurate Reporting", description: "Providing clear, reliable financial reports for informed decision-making." },
    { icon: TaxReturnFiling, title: "Risk Mitigation", description: "Identifying and managing financial and tax risks to protect your business." },
    { icon: VatReturnFiling, title: "Strategic Financial Insights", description: "Offering financial insights to improve operations and support growth." },
    { icon: TaxAgentServices, title: "Personalized Client Care", description: "Building lasting relationships with personalized support and guidance." }
  ]
}

// ============================ | Pricing | ============================
export const pricingPlans = [
  {
    name: "Basic",
    price: 850,
    description: "Basic plan for small needs",
    features: [],
    navLink: ACC_BOOK_SRV_PATH,
    isActive: false,
  },
  {
    name: "Standard",
    price: 1350,
    description: "Standard package with extra features",
    features: [],
    navLink: ACC_BOOK_SRV_PATH,
    isActive: true,
  },
  {
    name: "Advanced",
    price: 2750,
    description: "Advanced solution for businesses",
    features: [],
    navLink: ACC_BOOK_SRV_PATH,
    isActive: false,
  },
  {
    name: "Premium",
    price: 3850,
    description: "Premium plan with extra benefits",
    features: [],
    navLink: ACC_BOOK_SRV_PATH,
    isActive: true,
  },
];

// ============================ | Landing Page | ============================
export const lpWhyUs = {
  id: 1,
  image: WhyChooseUs,
  imageAlt: "Why Choose Us Image",
  subtitle: "WHY CHOOSE CREST VISIONS",
  title: "Trusted Expertise, Tailored for Your Business",
  description: "",
  listing: [
    {
      title: "Certified Industry Experts",
      text: "Rely on experienced professionals for precise financial and tax management.",
    },
    {
      title: "Customized Business Solutions",
      text: "We adapt accounting, tax, and compliance services to your company's needs.",
    },
    {
      title: "Complete UAE Tax Compliance",
      text: "Stay fully aligned with UAE tax laws to avoid penalties and optimize returns.",
    },
    {
      title: "Transparent & Accurate Reporting",
      text: "Access clear financial insights that support confident decision-making.",
    },
    {
      title: "Cost-Effective & Time-Saving",
      text: "Outsource accounting to reduce costs and focus on growth.",
    },
    {
      title: "Personalized Client Care",
      text: "We build lasting partnerships through dedicated support and guidance.",
    },
  ],
};

// ============================ | Privacy Policy | ============================
export const privacyPolicy = [
  {
    title: "Information Collection",
    description:
      "We collect personal and business information that you provide voluntarily through our website, contact forms, or direct communication. This may include your name, email, phone number, and business details.",
  },
  {
    title: "Use of Information",
    description:
      "The information collected is used to respond to inquiries, provide services, improve our offerings, and communicate with you regarding updates, promotions, or important notices.",
  },
  {
    title: "Data Protection",
    description:
      "We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, or alteration.",
  },
  {
    title: "Third-Party Sharing",
    description:
      "We do not sell, rent, or trade your personal information. However, we may share data with trusted third-party service providers who assist in delivering our services, subject to confidentiality agreements.",
  },
  {
    title: "Legal Compliance",
    description:
      "We may disclose personal information if required by law or in response to legal requests, such as subpoenas or court orders.",
  },
  {
    title: "Data Retention",
    description:
      "Your information is retained only for as long as necessary to fulfill the purposes outlined in this policy or as required by law. Once no longer needed, data is securely deleted or anonymized.",
  },
  {
    title: "User Rights",
    description:
      "You have the right to access, update, or request the deletion of your personal data. You may also opt out of communications or restrict certain processing activities.",
  },
  {
    title: "Third-Party Links",
    description:
      "Our website may contain links to external websites. We are not responsible for the privacy practices or content of third-party sites and encourage you to review their privacy policies.",
  },
  {
    title: "Children's Privacy",
    description:
      "Our services are not intended for individuals under the age of 18, and we do not knowingly collect information from minors.",
  },
  {
    title: "Policy Updates",
    description:
      "We may update this privacy policy from time to time. Any significant changes will be communicated through our website or direct notification where applicable.",
  },
];

// ============================ | Terms and condtitions | ============================

export const termsAndConditions = [
  {
    title: "Acceptance of Terms",
    description:
      "By accessing or using our website and services, you agree to be bound by these Terms and Conditions. If you do not agree, please refrain from using our services.",
  },
  {
    title: "Services Provided",
    description:
      "We offer digital marketing, design, and development services. The scope of services, pricing, and deliverables are agreed upon separately in contracts or service agreements.",
  },
  {
    title: "User Responsibilities",
    description:
      "Users must provide accurate information, comply with applicable laws, and refrain from engaging in any fraudulent, abusive, or harmful activities while using our services.",
  },
  {
    title: "Intellectual Property",
    description:
      "All content, trademarks, logos, and materials on this website are owned by or licensed to us. You may not reproduce, distribute, or modify any content without prior permission.",
  },
  {
    title: "Payment and Billing",
    description:
      "Payments for services must be made as per agreed terms. Late or non-payment may result in service suspension or termination.",
  },
  {
    title: "Limitation of Liability",
    description:
      "We are not liable for any indirect, incidental, or consequential damages arising from the use of our services, except where prohibited by law.",
  },
  {
    title: "Termination of Services",
    description:
      "We reserve the right to suspend or terminate services if a user violates these Terms and Conditions or engages in activities that harm our business or reputation.",
  },
  {
    title: "Third-Party Links",
    description:
      "Our website may contain links to third-party websites. We do not control or endorse their content and are not responsible for any issues arising from their use.",
  },
  {
    title: "Amendments",
    description:
      "We may update these Terms and Conditions at any time. Continued use of our services after changes are posted constitutes acceptance of the revised terms.",
  },
  {
    title: "Governing Law",
    description:
      "These Terms and Conditions are governed by the laws of [Your Jurisdiction]. Any disputes will be resolved in the courts of [Your Location].",
  },
];

// ============================ | Service Gallery | ============================
export const serviceGallery = {
  title: "Our Core Services",
  desc: "Expert services for business success",
  services: [
    {
      id: 1,
      image: Gal1,
      title: "Accounting & Bookkeeping",
      description: "Ensure accurate financial records and compliance with our expert accounting and bookkeeping services.",
      link: ACC_BOOK_SRV_PATH
    },
    {
      id: 2,
      image: Gal3,
      title: "Tax Services",
      description: "Comprehensive tax solutions for your business",
      subServices: [
        { id: 'tax-1', title: "UAE Corporate Tax" },
        { id: 'tax-2', title: "Value Added Tax - VAT" },
        { id: 'tax-3', title: "Excise Tax" }
      ],
      link: UAE_CORP_TAX_PATH
    },
    {
      id: 3,
      image: Gal2,
      title: "Auditing & Assurance",
      description: "Gain insights into your financial health with our reliable auditing and assurance solutions.",
      link: AUD_ASS_SRV_PATH
    },

    {
      id: 5,
      image: Gal4,
      title: "AML Compliance",
      description: "Protect your business from financial crimes with our Anti-Money Laundering (AML) compliance services.",
      link: ADV_ANTI_MONEY_LAU_PATH
    },
    {
      id: 6,
      image: Gal5,
      title: "UAE Company Setup",
      description: "Set up and launch your business in the UAE with our end-to-end company formation solutions.",
      link: COMM_UAE_BIZ_PATH
    },
    {
      id: 7,
      image: Gal6,
      title: "Digital Transformation",
      description: "Upgrade your business with cutting-edge digital solutions to improve efficiency and growth.",
      link: DGTL_BDG_PATH
    },
    {
      id: 8,
      image: img1,
      title: "Business Advisory",
      description: "Receive expert guidance on strategic decisions to enhance business performance and scalability.",
      link: ADV_BIZ_ADV_PATH
    },
  ]
};

// ============================ | Testimonials | ============================
export const testimonials = [
  {
    name: "Ibrahim",
    position: "Finance Executive - Aycafe UAE",
    text: "The team at “Crest Visions” is very professional. Their professionalism and attention to detail have made excise tax filing and financial management seamless. I can trust them to always provide accurate advice. Highly recommended!",
    rating: 5,
    bgColor: "primary"
  },
  {
    name: "Jene",
    position: "Finance Executive - Seidco UAE",
    text: "I've been working with this company for years, and their service is exceptional. They are always on top of tax laws and regulations, ensuring I'm compliant. Truly dependable!",
    rating: 5,
    bgColor: "danger"
  },
  {
    name: "Ahmed",
    position: "Finance Executive - Mike N Dad FZC",
    text: "As an expat in the UAE, navigating taxes was a challenge. “Crest Visions” made everything easy to understand and stress-free. They helped me save on tax compliance and gave me peace of mind. I wouldn't go anywhere else!",
    rating: 5,
    bgColor: "success"
  },
  {
    name: "Zarin",
    position: "CEO - You Wish Trade",
    text: "Running my business has never been smoother thanks to Crest Visions. Their expertise in tax strategies and accounting services has helped me grow my company.",
    rating: 5,
    bgColor: "warning"
  },
  {
    name: "Hussain",
    position: "CEO - Classic Escape Tourism",
    text: "The team at “Crest Visions” helped me streamline my accounting processes and improve my financial management. Their professionalism and expertise have made a real difference for my business.",
    rating: 5,
    bgColor: "info"
  },
  {
    name: "Naser",
    position: "CEO - Tabbak Jewelry CO",
    text: "I've been using “Crest Visions” for my accounting needs, and I couldn't be happier. Their team is professional, knowledgeable, and always on top of deadlines. I highly recommend their services!",
    rating: 5,
    bgColor: "primary"
  },
  {
    name: "Ahsan M",
    position: "CEO - Bur Dubai Engineering",
    text: "Working with “Crest Visions” for our internal audits has been fantastic. Their thorough analysis and actionable insights have helped us improve efficiency and compliance. A reliable partner for any business!",
    rating: 5,
    bgColor: "danger"
  },
  {
    name: "Ahmed",
    position: "CEO - Clock Tower Real Estate",
    text: "We've seen significant improvements in our internal processes since partnering with “Crest Visions”. Their auditors are meticulous, and their recommendations have made our operations smoother and more compliant.",
    rating: 5,
    bgColor: "success"
  },
  {
    name: "Ibrahim",
    position: "CEO - Rokn Al Dar Bldg Materials",
    text: "The team at “Crest Visions” exceeded our expectations. Their audit process was efficient, transparent, and thorough, helping us gain valuable insights into our financial operations. Highly professional and reliable—an absolute pleasure to work with!",
    rating: 5,
    bgColor: "warning"
  },
  {
    name: "Khulod",
    position: "CEO - Creative Hub Events",
    text: "The personalized service at “Crest Visions” is unbeatable. I trust them completely with my financial matters.",
    rating: 5,
    bgColor: "info"
  }
];

// ============================ | Tax Services | ============================
// Define columns for the table
export const taxSrvTitle = "Tax Services";
export const taxSrvDesc = "One Stop for Complete Tax Support";

export const taxSrvColumns = [
  'UAE Corporate Tax',
  'Value Added Tax - VAT',
  'Excise Tax'
];

// Define rows for each column
export const taxSrvRows = [
  // Column 1 - UAE Corporate Tax
  [
    'Corporate Tax Registration',
    'Corporate Tax Return Filing',
    'Amendments & Record Update',
    'TRN De-registration',
    'Installment & Waivers Support',
    'Penalty Re-consideration',
    'Transfer Pricing Rules',
    'Corporate Tax Health Check',
    'Tax Audit Support',
    'Voluntary Disclosure'
  ],
  // Column 2 - Value Added Tax - VAT
  [
    'VAT Return Filing',
    'Amendments & Record Up-date',
    'TRN De-registration',
    'VAT Refunds',
    'Special Refunds - UAE Nationals',
    'Customs TRN Linking',
    'VAT Health Check',
    'Voluntary Disclosure',
    'VAT Compliance',
    'VAT Audit Support'
  ],
  // Column 3 - Excise Tax
  [
    'Excise Tax Registration',
    'Excise Tax Returns Filing',
    'Excise Products Registration',
    'Excise Refunds',
    'Excise Tax Computations',
    'Excise Health Check',
    'Designated Zone Compliance',
    'Excise Tax Compliance',
    'Excise Audit Support'
  ]
];

// ============================ | Industies we serve | ============================
export const idtsWeSrv = {
  title: "Industries We Serve",
  description: (
    <>
      {/* <p className="fs-17">
        We cater to a wide range of industries, providing expert services that meet the unique needs of each sector.
        Our team understands the specific challenges and opportunities within each industry, allowing us to deliver
        tailored solutions that drive growth, efficiency, and innovation.
      </p>
      <p className="fs-17">
        Whether it&apos;s helping real estate developers streamline their operations, assisting healthcare providers in
        enhancing patient care, or empowering e-commerce businesses with cutting-edge technology, we are committed
        to making a meaningful impact. Our experience spans various sectors, ensuring that we bring industry-best
        practices and innovative strategies to every project.
      </p> */}
    </>
  ),
  listItems: [
    "Real Estate & Construction",
    "Healthcare",
    "Retail & E-Commerce",
    "Technology & Startups",
    "Hospitality & Tourism",
    "Transportation & Logistics",
    "Manufacturing & Trading",
    "Education"
  ],
  imgSrc: IndusWeSrv,
  imgAlt: "Industries",
  yearsOfExperience: 15
};