// ─── Shared API envelope ──────────────────────────────────────────────────────

/** Generic paginated response from Laravel */
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
    from: number | null;
    to: number | null;
  };
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
}

// ─── Blog ─────────────────────────────────────────────────────────────────────

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  status?: string | number;
  blogs_count?: number;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt?: string;
  summary?: string;
  content: string; // full HTML
  image?: string | null;
  image_url?: string | null;
  image_alt?: string | null;
  category: BlogCategory | null;
  seo?: BlogSeo;
  related_posts?: BlogPostSummary[];
  recent_posts?: BlogPostSummary[];
  views?: number;
  read_time?: number | null;
  published_date?: string;
  published_date_formatted?: string;
  published_at?: string;
  created_at?: string;
}

export interface BlogPostSummary {
  id: number;
  slug: string;
  title: string;
  excerpt?: string;
  summary?: string;
  image?: string | null;
  image_url?: string | null;
  image_alt?: string | null;
  category: BlogCategory | null;
  published_date?: string;
  published_date_formatted?: string;
  published_at?: string;
  read_time?: number | null;
}

export interface BlogSeo {
  title: string | null;
  description: string | null;
  keywords: string | null;
  og_image: string | null;
}

export interface BlogListParams {
  page?: number;
  per_page?: number;
  category?: string; // slug or ID
  search?: string;
}

// ─── Contact ─────────────────────────────────────────────────────────────────

export interface ContactInfo {
  whatsapp:
    | string
    | {
        is_enabled?: boolean;
        status?: string;
        number?: string;
        phone_number?: string;
        default_message?: string;
        direct_url?: string;
      }
    | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  status: boolean;
}

export interface ContactSubmitPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface ContactSubmitResponse {
  message: string;
  success: boolean;
}

// ─── WhatsApp ────────────────────────────────────────────────────────────────

export interface WhatsAppConfig {
  phone?: string;
  phone_number?: string;
  number?: string;
  message?: string;
  default_message?: string;
  status: boolean | string;
  is_enabled?: boolean;
  url?: string; // pre-computed wa.me link from backend
  direct_url?: string;
}

export interface WhatsAppClickPayload {
  page_url: string;
}

export interface WhatsAppClickResponse {
  message: string;
  success: boolean;
}

export interface WhatsAppClicksTotal {
  total: number;
  today: number;
  weekly: number;
  monthly: number;
}

export interface WhatsAppAnalyticsParams {
  start_date?: string; // YYYY-MM-DD
  end_date?: string;   // YYYY-MM-DD
  page_url?: string;   // substring filter
}

export interface WhatsAppAnalyticsDay {
  date: string;
  clicks: number;
}

export interface WhatsAppAnalytics {
  data: WhatsAppAnalyticsDay[];
  summary: {
    total: number;
    daily_average: number;
    peak_date: string | null;
    peak_clicks: number;
  };
}
