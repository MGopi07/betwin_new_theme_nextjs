"use client";

import { useState, useEffect } from "react";
import { whatsappService } from "@/lib/api/services/whatsapp.service";
import { contactService } from "@/lib/api/services/contact.service";
import { SITE, supportUrl } from "@/data/site";

export interface DynamicSupportContact {
  whatsapp: string;
  phone: string;
  email: string;
  chatUrl: string;
  enabled: boolean;
  loading: boolean;
  getWhatsappUrl: (message?: string) => string;
}

/**
 * Loads dynamic contact & WhatsApp details strictly from backend APIs:
 * - /api/v1/whatsapp/config
 * - /api/v1/contact/info
 */
export function useDynamicSupport(): DynamicSupportContact {
  const [state, setState] = useState<{
    whatsapp: string;
    phone: string;
    email: string;
    chatUrl: string;
    enabled: boolean;
    loading: boolean;
  }>({
    whatsapp: "",
    phone: "",
    email: "",
    chatUrl: "",
    enabled: false,
    loading: true,
  });

  useEffect(() => {
    let mounted = true;

    // Optional dev/test override via localStorage
    if (typeof window !== "undefined") {
      const override = localStorage.getItem("betwin_dynamic_whatsapp");
      if (override) {
        setState({
          whatsapp: override,
          phone: override,
          email: SITE.email || "",
          chatUrl: `https://wa.me/${override.replace(/\D/g, "")}`,
          enabled: true,
          loading: false,
        });
        return;
      }
    }

    // Call WhatsApp config and Contact info APIs simultaneously
    Promise.allSettled([
      whatsappService.getConfig(),
      contactService.getInfo(),
    ])
      .then(([waRes, contactRes]) => {
        if (!mounted) return;

        let liveWhatsapp = "";
        let livePhone = "";
        let liveEmail = "";
        let liveChatUrl = "";
        let isEnabled = false;

        // Process WhatsApp API response
        if (waRes.status === "fulfilled" && waRes.value?.data) {
          const wa = waRes.value.data as any;
          const phoneNum = wa.phone_number || wa.phone || wa.number || "";
          liveWhatsapp = phoneNum ? String(phoneNum) : "";
          liveChatUrl = wa.direct_url || wa.url || "";
          isEnabled = Boolean(
            wa.is_enabled !== undefined
              ? wa.is_enabled
              : wa.status === "enabled" || wa.status === true || wa.status === 1 || wa.status === "1"
          );
        }

        // Process Contact Info API response
        if (contactRes.status === "fulfilled" && contactRes.value?.data) {
          const c = contactRes.value.data as any;
          if (c.phone) livePhone = String(c.phone);
          if (c.email) liveEmail = String(c.email);

          // c.whatsapp can be an object: { number, phone_number, direct_url, is_enabled, status }
          if (c.whatsapp) {
            if (typeof c.whatsapp === "object") {
              const waObj = c.whatsapp;
              const waNum = waObj.phone_number || waObj.number || waObj.phone || "";
              if (!liveWhatsapp && waNum) {
                liveWhatsapp = String(waNum);
              }
              if (!liveChatUrl && (waObj.direct_url || waObj.url)) {
                liveChatUrl = String(waObj.direct_url || waObj.url);
              }
              if (waObj.is_enabled !== undefined || waObj.status !== undefined) {
                const waEnabled = Boolean(
                  waObj.is_enabled !== undefined
                    ? waObj.is_enabled
                    : waObj.status === "enabled" || waObj.status === true || waObj.status === 1 || waObj.status === "1"
                );
                isEnabled = isEnabled || waEnabled;
              }
            } else {
              if (!liveWhatsapp) {
                liveWhatsapp = String(c.whatsapp);
              }
            }
          }

          if (c.status !== undefined) {
            isEnabled = isEnabled || Boolean(c.status);
          }
        }

        // If phone wasn't explicitly returned separately, use the WhatsApp phone number
        if (!livePhone && liveWhatsapp && typeof liveWhatsapp === "string") {
          livePhone = liveWhatsapp;
        }

        setState({
          whatsapp: typeof liveWhatsapp === "string" ? liveWhatsapp : "",
          phone: typeof livePhone === "string" ? livePhone : "",
          email: typeof liveEmail === "string" ? liveEmail : "",
          chatUrl: typeof liveChatUrl === "string" ? liveChatUrl : "",
          enabled: isEnabled,
          loading: false,
        });
      })
      .catch(() => {
        if (!mounted) return;
        setState((prev) => ({ ...prev, loading: false }));
      });

    return () => {
      mounted = false;
    };
  }, []);

  const getWhatsappUrl = (message = "Hello BETWIN support, I need assistance."): string => {
    // If we have a direct WhatsApp URL from the backend
    if (state.chatUrl) {
      if (!message) return state.chatUrl;
      // If the URL already contains &text= or ?text=, return as is or append
      if (state.chatUrl.includes("text=")) {
        return state.chatUrl;
      }
      return `${state.chatUrl}${state.chatUrl.includes("?") ? "&" : "?"}text=${encodeURIComponent(message)}`;
    }

    const raw = String(state.whatsapp || "").replace(/\D/g, "");
    if (raw) {
      return `https://wa.me/${raw}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
    }
    return supportUrl(message);
  };

  return { ...state, getWhatsappUrl };
}
