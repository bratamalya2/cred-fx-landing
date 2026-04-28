"use client";

import { useEffect, useRef } from "react";
import { brandConfig } from "@/lib/brand.config";

export function DynamicFavicon() {
  const linkRef = useRef<HTMLLinkElement | null>(null);

  useEffect(() => {
    // Create one favicon link on mount and keep a ref to it
    if (!linkRef.current) {
      // Remove any existing favicons first (server-rendered ones)
      document.querySelectorAll("link[rel~='icon']").forEach((el) => el.remove());

      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/x-icon";
      link.href = brandConfig.assets.favicon;
      document.head.appendChild(link);
      linkRef.current = link;
    }

    // Cleanup: remove the link only when this component unmounts
    return () => {
      if (linkRef.current && linkRef.current.parentNode) {
        linkRef.current.parentNode.removeChild(linkRef.current);
        linkRef.current = null;
      }
    };
  }, []);

  return null;
}
