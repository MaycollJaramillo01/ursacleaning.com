"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { business } from "@/config/business";
import { services } from "@/content/en";
import { contactSchema, type ContactFormData } from "@/lib/contact-schema";

type SubmitState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const fieldClass =
  "min-h-12 w-full rounded-lg border border-[color:var(--line)] bg-[color:var(--background)] px-4 text-[color:var(--ink)] placeholder:text-[color:var(--muted)] focus:border-[color:var(--accent)] focus:outline-none";

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      location: "",
      facilityType: "Data center",
      service: "",
      facilitySize: "",
      emergency: "No",
      message: "",
      consent: false,
      website: "",
    },
  });

  async function onSubmit(data: ContactFormData) {
    setSubmitState({ status: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(
          result.message ?? "We could not send your request. Please try again.",
        );
      }

      setSubmitState({
        status: "success",
        message:
          result.message ?? "Your request has been sent. We will be in touch.",
      });
      reset();
    } catch (error) {
      setSubmitState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "We could not send your request. Please try again.",
      });
    }
  }

  if (submitState.status === "success") {
    return (
      <div
        className="hairline flex min-h-[28rem] flex-col items-start justify-center rounded-xl border bg-[color:var(--background)] p-8"
        role="status"
      >
        <CheckCircle2
          aria-hidden="true"
          className="text-[color:var(--accent)]"
          size={40}
          strokeWidth={1.8}
        />
        <h2 className="font-display mt-5 text-4xl font-bold">
          Assessment request received.
        </h2>
        <p className="mt-3 max-w-md leading-7 text-[color:var(--muted)]">
          {submitState.message}
        </p>
        <button
          type="button"
          className="button-secondary mt-7"
          onClick={() => setSubmitState({ status: "idle" })}
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.name?.message} htmlFor="name">
          <input
            id="name"
            autoComplete="name"
            className={fieldClass}
            placeholder="First and last name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
        </Field>
        <Field
          label="Company / organization"
          error={errors.company?.message}
          htmlFor="company"
        >
          <input
            id="company"
            autoComplete="organization"
            className={fieldClass}
            placeholder="Facility or company name"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            {...register("company")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Work email" error={errors.email?.message} htmlFor="email">
          <input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            className={fieldClass}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </Field>
        <Field label="Phone" error={errors.phone?.message} htmlFor="phone">
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className={fieldClass}
            placeholder="Direct phone"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Facility location / ZIP"
          error={errors.location?.message}
          htmlFor="location"
        >
          <input
            id="location"
            className={fieldClass}
            placeholder="City, ZIP, or campus"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "location-error" : undefined}
            {...register("location")}
          />
        </Field>
        <Field
          label="Facility type"
          error={errors.facilityType?.message}
          htmlFor="facilityType"
        >
          <select
            id="facilityType"
            className={fieldClass}
            aria-invalid={Boolean(errors.facilityType)}
            {...register("facilityType")}
          >
            <option value="Data center">Data center</option>
            <option value="Cleanroom">Cleanroom</option>
            <option value="Medical">Medical</option>
            <option value="Industrial">Industrial</option>
            <option value="Commercial / retail">Commercial / retail</option>
            <option value="Other">Other</option>
          </select>
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Service needed" error={errors.service?.message} htmlFor="service">
          <select
            id="service"
            className={fieldClass}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            {...register("service")}
          >
            <option value="">Choose a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.name}>
                {service.name}
              </option>
            ))}
            <option value="Not sure">Not sure yet</option>
          </select>
        </Field>
        <Field
          label="Approx. size (optional)"
          error={errors.facilitySize?.message}
          htmlFor="facilitySize"
        >
          <input
            id="facilitySize"
            className={fieldClass}
            placeholder="Sq ft or room count"
            {...register("facilitySize")}
          />
        </Field>
      </div>

      <Field
        label="Emergency service?"
        error={errors.emergency?.message}
        htmlFor="emergency"
      >
        <select id="emergency" className={fieldClass} {...register("emergency")}>
          <option value="No">No — planned assessment</option>
          <option value="Yes">Yes — call us now if the site is down</option>
        </select>
        <p className="mt-2 text-xs text-[color:var(--muted)]">
          Ohio: {business.displayPhoneOhio}. Los Angeles:{" "}
          {business.displayPhoneLA}.
        </p>
      </Field>

      <Field
        label="Facility notes"
        error={errors.message?.message}
        htmlFor="message"
      >
        <textarea
          id="message"
          rows={6}
          className={`${fieldClass} resize-y py-3`}
          placeholder="Occupied vs. vacant, access rules, SOPs, COI needs, and the outcome you need."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : "message-help"}
          {...register("message")}
        />
        <p id="message-help" className="mt-2 text-xs text-[color:var(--muted)]">
          Please do not include payment or other sensitive information.
        </p>
      </Field>

      <div
        className="absolute top-auto -left-[10000px] h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[color:var(--muted)]">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 accent-[color:var(--accent)]"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            {...register("consent")}
          />
          <span>
            I agree that URSA Critical Facilities Cleaning may contact me about
            this assessment request.
          </span>
        </label>
        {errors.consent?.message && (
          <p
            id="consent-error"
            className="mt-2 text-sm font-bold text-red-700 dark:text-red-300"
          >
            {errors.consent.message}
          </p>
        )}
      </div>

      {submitState.status === "error" && (
        <p
          className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm font-bold text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
          role="alert"
        >
          {submitState.message}
        </p>
      )}

      <button
        className="button-primary w-full sm:w-fit"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending request..." : "Request Facility Assessment"}
        {!isSubmitting && (
          <ArrowRight aria-hidden="true" size={17} strokeWidth={2} />
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-extrabold" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${htmlFor}-error`}
          className="mt-2 text-sm font-bold text-red-700 dark:text-red-300"
        >
          {error}
        </p>
      )}
    </div>
  );
}
