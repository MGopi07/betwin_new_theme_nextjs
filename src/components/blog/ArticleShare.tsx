"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function ArticleShare({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const shareWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(
      `${title}\n${window.location.href}`
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={shareWhatsApp}
        className="btn btn-secondary btn-sm"
      >
        <Icon name="message-circle" /> Share on WhatsApp
      </button>
      <button type="button" onClick={copyLink} className="btn btn-ghost btn-sm">
        <Icon name="link" /> {copied ? "Link copied!" : "Copy link"}
      </button>
    </div>
  );
}
