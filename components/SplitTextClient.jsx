"use client";

import Script from "next/script";

const SplitTextClient = () => {
  return (
    <>
      <Script
        src="/js/splitText.min.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log("✅ Split Text Loaded Successfully");
        }}
        onError={(e) => {
          console.error("❌ Failed to load Split Text", e);
        }}
      />
    </>
  );
};

export default SplitTextClient;

