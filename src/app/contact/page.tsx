import type { Metadata } from "next";
import { BusinessDetails } from "@/components/business-details";
import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/page-intro";
import { cta } from "@/config/business";

export const metadata: Metadata = {
  title: "Request a Facility Assessment",
  description:
    "Request a facility assessment from URSA for data center, cleanroom, medical, industrial, or commercial cleaning in Central Ohio or Los Angeles.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageIntro
        label="Contact"
        title="Request a facility assessment."
        description="Company, facility type, location, and service needed. If the site is down, call the Ohio or Los Angeles line first."
      />

      <section className="section-space">
        <div className="site-container grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-4xl font-semibold">
              Business details
            </h2>
            <div className="mt-8">
              <BusinessDetails />
            </div>
          </aside>
          <div className="rounded-xl bg-[color:var(--surface)] p-6 shadow-[var(--shadow)] sm:p-8 lg:p-10">
            <h2 className="font-display text-4xl font-semibold">
              {cta.primary}
            </h2>
            <p className="mt-3 mb-8 max-w-xl text-sm leading-7 text-[color:var(--muted)]">
              Required fields must be completed before the request can be sent.
              Emergency work should start with a phone call.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
