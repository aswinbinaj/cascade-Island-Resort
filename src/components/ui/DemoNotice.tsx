import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface DemoNoticeProps {
  message?: string;
  tone?: "light" | "dark";
  className?: string;
}

export function DemoNotice({
  message = "Demonstration preview: details, rates, menus, and availability displayed here are sample placeholders pending confirmation by Cascade Island.",
  tone = "light",
  className,
}: DemoNoticeProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 px-4 py-3 border text-[0.8rem] leading-relaxed rounded-[2px]",
        tone === "light"
          ? "bg-ivory-deep/70 border-soft-beige text-muted-grey"
          : "bg-navy-soft/50 border-champagne-gold/25 text-warm-ivory/80",
        className
      )}
      role="note"
    >
      <Info className="w-4 h-4 shrink-0 mt-0.5 text-champagne-gold" strokeWidth={1.6} />
      <span>{message}</span>
    </div>
  );
}
