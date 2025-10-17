"use client";

import Script from "next/script";

const ViewPortJQueryClient = () => {
  return (
    <>
      <Script
        src="/js/viewport.jquery.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log("✅ Viewport jquery Loaded Successfully");
        }}
        onError={(e) => {
          console.error("❌ Failed to load Viewport jquery", e);
        }}
      />
    </>
  );
};

export default ViewPortJQueryClient;