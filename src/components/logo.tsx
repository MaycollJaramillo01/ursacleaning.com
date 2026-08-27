import Image from "next/image";
import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center rounded-lg bg-black px-2 py-1"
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
