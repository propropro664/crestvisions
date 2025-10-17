"use client";

import Script from "next/script";

const MainJsClient = () => {
  return (
    <>
      <Script
        src="/js/main.js"
        strategy="lazyOnload"
        onLoad={() => {
          console.log("✅ Main JS Loaded Successfully");
        }}
        onError={(e) => {
          console.error("❌ Failed to load Main JS", e);
        }}
      />
    </>
  );
};

export default MainJsClient;