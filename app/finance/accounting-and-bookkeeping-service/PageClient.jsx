"use client";
import { useEffect, useRef } from "react";

import ServiceBenefit from "@/components/service/ServiceBenefit";
import ServicesGrid from "@/components/service/ServiceGrid";
import ServiceHero from "@/components/service/ServiceHero";
import DynamicTable from "@/components/service/ServicePkgTable";

import {
  accAndBookBnfDesc,
  accAndBookBnfTitle,
  accAndBookHeroDesc,
  accAndBookHeroImg,
  accAndBookHeroTitle,
  accAndBookPackages,
  accAndBookPackagesData,
  accAndBookServiceBenefits,
  accAndBookServices,
  accAndBookSrvDesc,
  accAndBookSrvTitle,
  accAndBookTableDesc,
  accAndBookTableNote,
  accAndBookTableTitle
} from "@/db/agencyService";

export default function page() {
  const dynamicTableRef = useRef(null);

  useEffect(() => {
    if (window.location.hash === "#dynamic-table" && dynamicTableRef.current) {
      dynamicTableRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <ServiceHero
        title={accAndBookHeroTitle}
        description={accAndBookHeroDesc}
        img={accAndBookHeroImg}
      />

      <ServicesGrid
        title={accAndBookSrvTitle}
        description={accAndBookSrvDesc}
        services={accAndBookServices}
      />

      <ServiceBenefit
        title={accAndBookBnfTitle}
        description={accAndBookBnfDesc}
        benefits={accAndBookServiceBenefits}
      />

      <div id="dynamic-table" ref={dynamicTableRef}>
        <DynamicTable
          title={accAndBookTableTitle}
          description={accAndBookTableDesc}
          headers={accAndBookPackages}
          data={accAndBookPackagesData}
          note={accAndBookTableNote}
        />
      </div>
    </>
  )
};
