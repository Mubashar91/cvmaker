"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE_CLIENT } from "@/config/ads";

/** Load optional providers after hydration, keeping form routes free of new ad requests. */
export function SiteScripts({ analytics }: { analytics: boolean }) {
  const pathname = usePathname();
  const contentPage = pathname === "/" || /^\/(tips|templates|cv-examples)(\/|$)/.test(pathname);
  useEffect(() => {
    if (!contentPage) return;
    let script: HTMLScriptElement | undefined;
    const timer = setTimeout(() => {
      // A missing page keeps its own address (such as /tips/old-guide/), and Google does not allow ads on error pages.
      if (document.querySelector("[data-no-ads]")) return;
      script = document.createElement("script");
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
      document.head.appendChild(script);
    }, 5_000);
    return () => { clearTimeout(timer); script?.remove(); };
  }, [contentPage]);
  useEffect(() => {
    if (!analytics) return;
    const script = document.createElement("script");
    script.defer = true; script.src = "/_vercel/insights/script.js";
    document.head.appendChild(script);
    return () => { script.remove(); };
  }, [analytics]);
  return null;
}
