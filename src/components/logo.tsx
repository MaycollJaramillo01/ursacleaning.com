import Image from "next/image";
import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center rounded-md bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-[color:var(--line)]"
      aria-label="URSA Critical Facilities Cleaning home"
    >
      <Image
        src="/images/brand/logo.png"
        alt="URSA Critical Facilities Cleaning"
        width={493}
        height={182}
        className={compact ? "h-12 w-auto" : "h-14 w-auto"}
        priority
      />
    </Link>
  );
}
