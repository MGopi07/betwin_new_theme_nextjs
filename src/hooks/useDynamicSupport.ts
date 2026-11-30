"use client";

import { useState, useEffect } from "react";
import { SITE, supportUrl } from "@/data/site";

export interface DynamicSupportContact {
  whatsapp: string;
  phone: string;
  email: string;
  getWhatsappUrl: (message?: string) => string;
}

/**
 * Hook to dynamically load support contact numbers (e.g. WhatsApp rotation)
 * 1. Checks localStorage for immediate testing/override ('betwin_dynamic_whatsapp')
 * 2. Fetches from /api/support-config
 * 3. Falls back gracefully to default SITE configuration
 */
export function useDynamicSupport(): DynamicSupportContact {
  const [contact, setContact] = useState<{
    whatsapp: string;
    phone: string;
    email: string;
  }>({
    whatsapp: SITE.whatsapp || "+91 98765 43210",
    phone: SITE.phone,
    email: SITE.email,
  });

  useEffect(() => {
    let isMounted = true;

    async function loadSupportConfig() {
      try {
        // 1. Check for local testing override (e.g. window.localStorage)
        if (typeof window !== "undefined") {
          const localOverride = localStorage.getItem("betwin_dynamic_whatsapp");
          if (localOverride) {
            setContact((prev) => ({ ...prev, whatsapp: localOverride }));
            return;
          }
        }

        // 2. Fetch from internal /api/support-config endpoint
        const res = await fetch("/api/support-config", { cache: "no-store" });
        if (!res.ok) return;

        const data = await res.json();
        if (data?.whatsapp && isMounted) {
          setContact((prev) => ({
            ...prev,
            whatsapp: data.whatsapp,
            phone: data.phone || prev.phone,
            email: data.email || prev.email,
          }));
        }
      } catch {
        // Graceful fallback to static site config on failure
      }
    }

    loadSupportConfig();

    return () => {
      isMounted = false;
    };
  }, []);

  const getWhatsappUrl = (
    message = "Hello BETWIN support, I need assistance."
  ): string => {
    const rawNumber = contact.whatsapp.replace(/\D/g, "");
    if (!rawNumber) return supportUrl(message);
    return `https://wa.me/${rawNumber}${
      message ? `?text=${encodeURIComponent(message)}` : ""
    }`;
  };

  return {
    ...contact,
    getWhatsappUrl,
  };
}
