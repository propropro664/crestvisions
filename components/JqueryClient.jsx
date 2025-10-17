"use client";

import { useEffect } from "react";

const JqueryClient = () => {
  useEffect(() => {
    if (typeof window !== "undefined" && !window.jQuery) {
      window.jQuery = window.$ = require("../public/js/jquery-3.6.0.min.js");
      console.log("✅ jQuery Loaded Successfully:", window.jQuery.fn.jquery);
    }
  }, []);

  return null;
};

export default JqueryClient;
