"use client";

import { useState, useEffect } from "react";
import { FAQS } from "@/data/faqs";
import { Icon } from "@/components/ui/Icon";

export function FaqAccordion() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const syncHash = () => {
      const id = window.location.hash.slice(1);
      if (id.startsWith("faq-")) {
        setOpenIds((prev) => ({ ...prev, [id]: true }));
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-3">
      {FAQS.map((item, i) => {
        const isOpen = Boolean(openIds[item.id]);
        return (
          <div
            key={item.id}
            id={item.id}
            className={`faq-item ${isOpen ? "is-open" : ""}`}
          >
            <h3>
              <button
                type="button"
                className="faq-trigger"
                id={`${item.id}-q`}
                aria-expanded={isOpen}
                aria-controls={`${item.id}-a`}
                onClick={() => toggle(item.id)}
              >
                <span className="flex items-center gap-3.5">
                  <span className="faq-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>{item.question}</span>
                </span>
                <span className="faq-toggle" aria-hidden="true">
                  <Icon name="plus" className="icon-plus" />
                  <Icon name="minus" className="icon-minus" />
                </span>
              </button>
            </h3>
            <div
              className="faq-panel"
              id={`${item.id}-a`}
              role="region"
              aria-labelledby={`${item.id}-q`}
            >
              <div>
                <p className="faq-answer">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
