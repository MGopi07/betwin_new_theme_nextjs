/**
 * Contact Service
 * ─────────────────────────────────────────────────────────────────────────────
 * Contact info retrieval and form submission.
 */

import { apiClient } from "@/lib/api/client";
import type {
  ContactInfo,
  ContactSubmitPayload,
  ContactSubmitResponse,
} from "@/lib/api/types";

const BASE = "/api/v1";

export const contactService = {
  /**
   * GET /api/v1/contact/info
   * Returns live contact details (email, phone, WhatsApp).
   * Returns `data: null` when WhatsApp integration is disabled.
   */
  getInfo() {
    return apiClient.get<{ data: ContactInfo | null }>(`${BASE}/contact/info`, {
      next: { revalidate: 120 },
    });
  },

  /**
   * POST /api/v1/contact/submit
   * Validates and stores the inquiry, then dispatches queued emails.
   */
  submit(payload: ContactSubmitPayload) {
    return apiClient.post<ContactSubmitResponse>(
      `${BASE}/contact/submit`,
      payload,
      { cache: "no-store" }
    );
  },
};
