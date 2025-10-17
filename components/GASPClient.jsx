"use client";

import Script from "next/script";

const GASPClient = () => {
  return (
    <>
      <Script
        src="/js/gasp.min.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log("✅ GASP Loaded Successfully");
        }}
        onError={(e) => {
          console.error("❌ Failed to load GASP", e);
        }}
      />
    </>
  );
};

export default GASPClient;