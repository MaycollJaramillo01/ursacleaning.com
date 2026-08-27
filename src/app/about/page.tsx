import type { Metadata } from "next";
import { ArrowRight, Building2, MapPin, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { QuoteBand } from "@/components/quote-band";
import { business, cta } from "@/config/business";

export const metadata: Metadata = {
  title: "About URSA Critical Facilities Cleaning",
  description:
    "URSA is a minority, female-owned critical facilities cleaning contractor — licensed, bonded, and insured — serving New Albany, Columbus, Central Ohio, and Los Angeles.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageIntro
        label="About"
        title="Critical workers for critical facilities."
        description="A minority, female-owned contractor built for data centers, medical facilities, cleanrooms, and other environments that cannot use ordinary janitorial methods."
      />

      <section className="section-space" aria-labelledby="owner-title">
        <div className="site-container grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
          <div className="grid grid-cols-5 gap-4">
            <div className="relative col-span-5 h-[28rem] overflow-hidden rounded-xl sm:col-span-4 sm:h-[36rem]">
              <Image
                src="/images/projects/ursa-server-room.jpg"
                alt="Server room environment URSA is staffed to clean"
                fill
                priority
                sizes="(max-width: 767px) 100vw, 52vw"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-3 col-start-3 -mt-20 hidden h-56 overflow-hidden rounded-xl border-8 border-[color:var(--background)] sm:block">
              <Image
                src="/images/projects/new-albany.jpg"
                alt="New Albany, Ohio — Central Ohio coverage"
                fill
                sizes="28vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <h2 id="owner-title" className="display-title text-5xl sm:text-6xl">
              The quality is reflected in our work.
            </h2>
            <p className="body-copy mt-6">
              URSA Critical Facilities Cleaning provides around-the-clock
              commercial cleaning for New Albany, Columbus, Central Ohio, and
              Los Angeles. The specialized core is medical, data center, and
              cleanroom work.
            </p>
            <p className="body-copy mt-4">
              Each crew is trained and closely supervised by a building
              supervisor. The company is licensed, bonded, and insured.
            </p>
            <Link className="button-primary mt-8" href="/contact">
              {cta.primary}
              <ArrowRight aria-hidden="true" size={17} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="surface-section section-space"
        aria-labelledby="company-facts"
      >
        <div className="site-container">
          <h2 id="company-facts" className="display-title max-w-2xl text-5xl">
            What the public site already proves.
          </h2>
          <div className="hairline mt-10 grid border-y md:grid-cols-3">
            <Fact
              icon={<MapPin aria-hidden="true" size={24} strokeWidth={1.8} />}
              title="Two markets"
            >
              New Albany / Columbus / six-county Central Ohio, and Los Angeles.
              Ohio {business.displayPhoneOhio}. LA {business.displayPhoneLA}.
            </Fact>
            <Fact
              icon={
                <ShieldCheck aria-hidden="true" size={24} strokeWidth={1.8} />
              }
              title="Accountability"
            >
              Licensed, bonded, insured. Trained crews. Building supervisor on
              the work.
            </Fact>
            <Fact
              icon={<Building2 aria-hidden="true" size={24} strokeWidth={1.8} />}
              title="Facility types"
            >
              Data centers, medical, cleanrooms, industrial, commercial, retail,
              and emergency coverage.
            </Fact>
          </div>
        </div>
      </section>

      <QuoteBand />
    </main>
  );
}

function Fact({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="hairline border-b py-8 md:border-r md:border-b-0 md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
      <div className="text-[color:var(--accent)]">{icon}</div>
      <h3 className="font-display mt-5 text-3xl font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
        {children}
      </p>
    </article>
  );
}
