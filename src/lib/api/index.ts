/**
 * Centralized API — barrel export
 * ─────────────────────────────────────────────────────────────────────────────
 * Import everything from here:
 *   import { blogService, contactService, whatsappService } from "@/lib/api";
 *   import type { BlogPost, WhatsAppConfig } from "@/lib/api";
 */

export { blogService }    from "@/lib/api/blog";
export { contactService } from "@/lib/api/contact";
export { whatsappService } from "@/lib/api/whatsapp";

export { apiClient, ApiError, buildQuery } from "@/lib/api/client";

export type {
  // shared
  PaginatedResponse,
  // blog
  BlogPost,
  BlogPostSummary,
  BlogCategory,
  BlogListParams,
  BlogSeo,
  // contact
  ContactInfo,
  ContactSubmitPayload,
  ContactSubmitResponse,
  // whatsapp
  WhatsAppConfig,
  WhatsAppClickPayload,
  WhatsAppClickResponse,
  WhatsAppClicksTotal,
  WhatsAppAnalyticsParams,
  WhatsAppAnalyticsDay,
  WhatsAppAnalytics,
} from "@/lib/api/types";
