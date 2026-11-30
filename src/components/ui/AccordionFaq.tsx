"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export interface FaqItemData {
  q: string;
  a: string;
}

interface AccordionFaqProps {
  items: FaqItemData[];
  idPrefix?: string;
}

export function AccordionFaq({ items, idPrefix = "faq" }: AccordionFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const itemId = `${idPrefix}-${i}`;

        return (
          <div
            key={i}
            id={itemId}
            className={`faq-item ${isOpen ? "is-open" : ""}`}
          >
            <h3>
              <button
                type="button"
                className="faq-trigger"
                id={`${itemId}-q`}
                aria-expanded={isOpen}
                aria-controls={`${itemId}-a`}
                onClick={() => toggle(i)}
              >
                <span className="flex items-center gap-3.5">
                  <span className="faq-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>{item.q}</span>
                </span>
                <span className="faq-toggle" aria-hidden="true">
                  <Icon name="plus" className="icon-plus" />
                  <Icon name="minus" className="icon-minus" />
                </span>
              </button>
            </h3>
            <div
              className="faq-panel"
              id={`${itemId}-a`}
              role="region"
              aria-labelledby={`${itemId}-q`}
            >
              <div>
                <p className="faq-answer">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
