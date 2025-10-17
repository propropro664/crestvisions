"use client";

import Script from "next/script";

const MeanMenuClient = () => {
  return (
    <>
      <Script
        src="/js/jquery.meanmenu.min.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log("✅ MeanMenu Loaded Successfully");
        }}
        onError={(e) => {
          console.error("❌ Failed to load MeanMenu", e);
        }}
      />
    </>
  );
};

export default MeanMenuClient;