"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div className="divide-y divide-soft-beige border-y border-soft-beige">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-6 flex items-start justify-between gap-6 text-left cursor-pointer group"
            >
              <div>
                <p className="text-[0.66rem] uppercase tracking-[0.2em] text-gold-muted mb-1.5">
                  {item.category}
                </p>
                <h2 className="font-serif text-[1.5rem] sm:text-[1.7rem] text-midnight-navy group-hover:text-gold-muted transition-colors leading-snug">
                  {item.question}
                </h2>
              </div>
              <span
                className={cn(
                  "mt-4 shrink-0 text-champagne-gold transition-transform duration-300",
                  isOpen && "rotate-45"
                )}
              >
                <Plus className="w-5 h-5" strokeWidth={1.5} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-8 text-[0.95rem] leading-[1.82] text-muted-grey max-w-3xl">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
