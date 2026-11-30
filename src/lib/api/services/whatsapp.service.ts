/**
 * WhatsApp Service
 * ─────────────────────────────────────────────────────────────────────────────
 * WhatsApp config, click recording, and analytics.
 */

import { apiClient, buildQuery } from "@/lib/api/client";
import type {
  WhatsAppConfig,
  WhatsAppClickPayload,
  WhatsAppClickResponse,
  WhatsAppClicksTotal,
  WhatsAppAnalyticsParams,
  WhatsAppAnalytics,
} from "@/lib/api/types";

const BASE = "/api/v1";

export const whatsappService = {
  /**
   * GET /api/v1/whatsapp/config
   * Returns phone, pre-filled message, status, and direct chat URL.
   */
  getConfig() {
    return apiClient.get<{ data: WhatsAppConfig }>(`${BASE}/whatsapp/config`, {
      next: { revalidate: 60 },
    });
  },

  /**
   * POST /api/v1/whatsapp/click
   * Records a button click (IP, User-Agent, page URL) for analytics.
   * Fire-and-forget — never throw on failure.
   */
  async recordClick(pageUrl: string): Promise<void> {
    try {
      await apiClient.post<WhatsAppClickResponse>(`${BASE}/whatsapp/click`, {
        page_url: pageUrl,
      } satisfies WhatsAppClickPayload);
    } catch {
      /* Analytics failures must never break the UI */
    }
  },

  /**
   * GET /api/v1/whatsapp/clicks/total
   * Aggregate click totals: overall, today, weekly, monthly.
   */
  getClicksTotal() {
    return apiClient.get<{ data: WhatsAppClicksTotal }>(
      `${BASE}/whatsapp/clicks/total`,
      { next: { revalidate: 300 } }
    );
  },

  /**
   * GET /api/v1/whatsapp/clicks/analytics
   * Date-wise time-series with summary stats.
   */
  getAnalytics(params: WhatsAppAnalyticsParams = {}) {
    const qs = buildQuery({
      start_date: params.start_date,
      end_date: params.end_date,
      page_url: params.page_url,
    });
    return apiClient.get<{ data: WhatsAppAnalytics }>(
      `${BASE}/whatsapp/clicks/analytics${qs}`,
      { next: { revalidate: 300 } }
    );
  },
};
