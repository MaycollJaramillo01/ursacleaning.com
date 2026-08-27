import { Phone } from "lucide-react";
import { business, hasPublicPhone } from "@/config/business";

export function CallBubble() {
  if (!hasPublicPhone) return null;

  return (
    <a
      href={`tel:${business.phone}`}
      className="group fixed right-4 bottom-4 z-50 flex items-center gap-2 sm:right-6 sm:bottom-6"
      aria-label={`Call URSA in Ohio at ${business.displayPhoneOhio}`}
    >
      <span className="hidden rounded-full bg-white px-4 py-2 text-sm font-bold text-[color:var(--brand-strong)] shadow-lg transition-transform group-hover:-translate-x-1 sm:block">
        Call Ohio
      </span>
      <span className="flex size-14 items-center justify-center rounded-full bg-[color:var(--accent)] text-[color:var(--brand-strong)] shadow-[0_12px_35px_rgb(0_0_0/0.24)] transition-transform group-hover:scale-105">
        <Phone aria-hidden="true" size={26} strokeWidth={2.2} />
      </span>
    </a>
  );
}
