import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Clock3,
  MapPin,
  Phone,
  Server,
  ShieldCheck,
  Siren,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "@/components/hero-video";
import { ProjectGrid } from "@/components/project-grid";
import { QuoteBand } from "@/components/quote-band";
import { business, cta, hasPublicPhone } from "@/config/business";
import { getServiceBySlug, serviceGroups } from "@/content/en";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const groupIcons = [Server, ShieldCheck, Siren] as const;

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="relative isolate min-h-[calc(100dvh-72px)] overflow-hidden bg-[color:var(--brand-strong)] text-white">
        <HeroVideo />
        <div className="site-container relative z-10 flex min-h-[calc(100dvh-72px)] items-end pt-28 pb-[clamp(4rem,10vh,7.5rem)] sm:pt-32">
          <div className="hero-enter max-w-[55rem]">
            <div className="border-l-2 border-[color:var(--accent)] pl-5 sm:pl-7">
              <p className="text-xs font-extrabold tracking-[0.15em] text-[color:var(--accent)] uppercase sm:text-sm">
                Critical infrastructure cleaning & sterilization
              </p>
              <h1 className="display-title mt-4 max-w-[54rem] text-[clamp(2.75rem,7vw,7.15rem)] leading-[0.88] text-[#f7fafc]">
                <span className="block">Critical workers</span>
                <span className="block">for critical facilities.</span>
              </h1>
            </div>

            <p className="mt-6 max-w-[39rem] text-base leading-7 text-white/82 sm:text-lg sm:leading-8">
              Data centers, medical facilities, cleanrooms, and industrial sites
              in New Albany, Columbus, Central Ohio, and Los Angeles. Licensed,
              bonded, and insured — available around the clock.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="button-primary" href="/contact">
                {cta.primary}
                <ArrowRight aria-hidden="true" size={17} strokeWidth={2} />
              </Link>
              {hasPublicPhone && (
                <a
                  className="button-secondary !border-white/45 !text-white hover:!border-white"
                  href={`tel:${business.phoneOhio}`}
                >
                  <Phone aria-hidden="true" size={17} strokeWidth={2} />
                  Ohio {business.displayPhoneOhio}
                </a>
              )}
              <Link
                className="button-secondary !border-white/45 !text-white hover:!border-white"
                href="/services"
              >
                View Services
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-bold tracking-[0.02em] text-white/65 sm:text-sm">
              <span>Licensed · Bonded · Insured</span>
              <span aria-hidden="true" className="text-[color:var(--accent)]">
                •
              </span>
              <span>24/7 coverage</span>
              <span aria-hidden="true" className="text-[color:var(--accent)]">
                •
              </span>
              <span>Ohio + Los Angeles</span>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Business highlights" className="hairline border-y">
        <div className="site-container grid sm:grid-cols-2 lg:grid-cols-4">
          <Highlight
            icon={<ShieldCheck aria-hidden="true" size={20} strokeWidth={2} />}
            title="Ownership"
            text="Minority, female-owned"
          />
          <Highlight
            icon={<Building2 aria-hidden="true" size={20} strokeWidth={2} />}
            title="Facility types"
            text="Critical, medical, industrial, commercial"
          />
          <Highlight
            icon={<MapPin aria-hidden="true" size={20} strokeWidth={2} />}
            title="Service area"
            text="Central Ohio and Los Angeles"
          />
          <Highlight
            icon={<Clock3 aria-hidden="true" size={20} strokeWidth={2} />}
            title="Availability"
            text="Around-the-clock / 24-7"
          />
        </div>
      </section>

      <section className="section-space" aria-labelledby="services-title">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="eyebrow">Services</p>
            <h2
              id="services-title"
              className="display-title text-5xl sm:text-6xl"
            >
              Specialists in critical facilities. Commercial janitorial in support.
            </h2>
            <p className="body-copy mt-6">
              Data centers, cleanrooms, and medical environments come first.
              Industrial and commercial programs, plus emergency response, round
              out the coverage.
            </p>
          </div>

          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {serviceGroups.map((group, index) => {
              const Icon = groupIcons[index];
              return (
                <article
                  key={group.name}
                  className="hairline border-t pt-6 md:min-h-72"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1 text-[color:var(--accent)]">
                      <Icon aria-hidden="true" size={24} strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="font-display text-3xl font-semibold">
                        {group.name}
                      </h3>
                      <p className="mt-3 max-w-lg text-sm leading-7 text-[color:var(--muted)]">
                        {group.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-7 grid gap-2 pl-10">
                    {group.slugs.map((slug) => {
                      const service = getServiceBySlug(slug);
                      if (!service) return null;
                      return (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="group flex items-center justify-between gap-4 rounded-lg px-3 py-2 font-bold hover:bg-[color:var(--surface-raised)]"
                        >
                          {service.name}
                          <ArrowRight
                            aria-hidden="true"
                            className="shrink-0 text-[color:var(--accent)] transition-transform group-hover:translate-x-1"
                            size={16}
                            strokeWidth={2}
                          />
                        </Link>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="surface-section section-space"
        aria-labelledby="projects-title"
      >
        <div className="site-container">
          <div className="mb-12 max-w-3xl">
            <h2
              id="projects-title"
              className="display-title text-5xl sm:text-6xl"
            >
              The environments this work is built for.
            </h2>
            <p className="body-copy mt-5">
              URSA photographs from the current site, plus stock of the facility
              types the company serves in Ohio and Los Angeles.
            </p>
          </div>
          <ProjectGrid limit={5} />
        </div>
      </section>

      <section className="section-space" aria-labelledby="about-title">
        <div className="site-container grid items-center gap-12 md:grid-cols-[1.08fr_0.92fr] md:gap-16">
          <div className="relative h-[32rem] overflow-hidden rounded-xl md:h-[42rem]">
            <Image
              src="/images/projects/new-albany.jpg"
              alt="New Albany, Ohio — URSA Central Ohio coverage"
              fill
              sizes="(max-width: 767px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="about-title" className="display-title text-5xl sm:text-6xl">
              The quality is reflected in our work.
            </h2>
            <p className="body-copy mt-6">
              URSA Critical Facilities Cleaning is a minority, female-owned
              contractor. Crews are trained for specialized environments and
              closely supervised by a building supervisor.
            </p>
            <p className="body-copy mt-4">
              Licensed, bonded, and insured. Around-the-clock service in New
              Albany, Columbus, Central Ohio, and Los Angeles.
            </p>
            <Link className="button-secondary mt-8" href="/about">
              About URSA
              <ArrowRight aria-hidden="true" size={17} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="surface-section section-space"
        aria-labelledby="approach-title"
      >
        <div className="site-container">
          <h2
            id="approach-title"
            className="display-title max-w-3xl text-5xl sm:text-6xl"
          >
            A facility assessment, not a casual message.
          </h2>
          <div className="hairline mt-12 grid gap-0 border-y md:grid-cols-4">
            <Approach title="Describe the facility">
              Type of environment, location, and whether the space is occupied.
            </Approach>
            <Approach title="Confirm access and risk">
              SOPs, PPE, insurance, and scheduling windows are reviewed before
              a crew is assigned.
            </Approach>
            <Approach title="Staff a supervised team">
              Trained crews work under a building supervisor — including 24/7
              and emergency requests.
            </Approach>
            <Approach title="Inspect the result">
              Quality checks close the loop so the standard holds after the
              shift ends.
            </Approach>
          </div>
        </div>
      </section>

      <QuoteBand />
    </main>
  );
}

function Highlight({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="hairline flex gap-3 border-b py-5 sm:px-5 sm:first:pl-0 lg:border-r lg:border-b-0 lg:last:border-r-0 lg:last:pr-0">
      <div className="mt-0.5 text-[color:var(--accent)]">{icon}</div>
      <div>
        <h2 className="text-sm font-extrabold">{title}</h2>
        <p className="mt-1 text-xs leading-5 text-[color:var(--muted)]">
          {text}
        </p>
      </div>
    </div>
  );
}

function Approach({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="hairline border-b py-7 md:border-r md:border-b-0 md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
      <h3 className="font-display text-2xl font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
        {children}
      </p>
    </article>
  );
}
