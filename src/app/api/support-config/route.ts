import { NextResponse } from "next/server";
import { SITE } from "@/data/site";

/**
 * GET /api/support-config
 * Endpoint for dynamic customer support contact details (WhatsApp, phone, email).
 * When you have your backend API, CRM, or database ready, plug it into this handler.
 */
export async function GET() {
  // Example future implementation:
  // try {
  //   const res = await fetch("https://your-crm-or-api.com/v1/active-support-agent", {
  //     headers: { Authorization: `Bearer ${process.env.CRM_API_KEY}` },
  //     next: { revalidate: 60 },
  //   });
  //   const data = await res.json();
  //   return NextResponse.json({ whatsapp: data.activeWhatsappNumber });
  // } catch (e) {
  //   // fallback to default
  // }

  const config = {
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || SITE.whatsapp || "+91 98765 43210",
    phone: SITE.phone,
    email: SITE.email,
    active: true,
  };

  return NextResponse.json(config);
}
