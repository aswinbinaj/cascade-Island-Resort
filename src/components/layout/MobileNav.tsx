"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { useEffect } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { RESORT_INFO } from "@/data/resort";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

const MOBILE_PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "The Island", href: "/about" },
  { label: "Accommodation", href: "/stay" },
  { label: "Dining", href: "/dining" },
  { label: "Restaurant Menus", href: "/menus" },
  { label: "Experiences", href: "/experiences" },
  { label: "Facilities", href: "/facilities" },
  { label: "Events & Celebrations", href: "/events" },
  { label: "Offers & Packages", href: "/offers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[70] bg-midnight-navy text-warm-ivory flex flex-col overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Top bar */}
          <div className="editorial-container flex items-center justify-between py-5 border-b border-warm-ivory/10">
            <Link href="/" onClick={onClose}>
              <BrandLogo variant="light" size="header" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-2 text-warm-ivory hover:text-champagne-gold transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>

          {/* Menu Links */}
          <nav className="editorial-container flex-1 py-10">
            <ul className="space-y-1">
              {MOBILE_PRIMARY_LINKS.map((item, idx) => {
                const active = pathname === item.href;
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.04 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center justify-between py-2.5 border-b border-warm-ivory/8 font-serif text-[1.65rem] leading-tight transition-colors",
                        active ? "text-champagne-gold" : "text-warm-ivory/95 hover:text-champagne-gold"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-50" strokeWidth={1.5} />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-10 pt-6">
              <Link
                href="/booking"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center bg-champagne-gold text-midnight-navy px-6 py-4 text-[0.78rem] font-medium uppercase tracking-[0.2em] rounded-[2px]"
              >
                Reserve Your Stay
              </Link>
              <div className="mt-6 text-[0.8rem] text-warm-ivory/65 space-y-1">
                <p>{RESORT_INFO.phonePlaceholder}</p>
                <p>{RESORT_INFO.emailPlaceholder}</p>
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
