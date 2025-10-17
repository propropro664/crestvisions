import OtherCommercialServices from "@/components/service/OtherCommercialServices";
import ServiceHero from "@/components/service/ServiceHero";
import {
  cmrSrvOthersDesc,
  cmrSrvOthersImg,
  cmrSrvOthersSrvDesc,
  cmrSrvOthersSrvServices,
  cmrSrvOthersSrvTitle,
  cmrSrvOthersTitle
} from "@/db/agencyService";

export const metadata = {
  title: 'Other Commercial Services - Crest Visions',
  description: 'Our other commercial services include ISO certifications, UAE Bank Account Assistance, Intellectual Property, Customs Registration, and Commercial Contracts.',
  keywords: [
    'ISO certifications',
    'UAE Bank Account Assistance',
    'Intellectual Property',
    'Customs Registration',
    'Commercial Contracts'
  ]
};

export default function page() {
  return (
    <>
      <ServiceHero
        title={cmrSrvOthersTitle}
        description={cmrSrvOthersDesc}
        img={cmrSrvOthersImg}
      />
      
      <OtherCommercialServices
        title={cmrSrvOthersSrvTitle}
        description={cmrSrvOthersSrvDesc}
        services={cmrSrvOthersSrvServices}
      />
    </>
  )
};