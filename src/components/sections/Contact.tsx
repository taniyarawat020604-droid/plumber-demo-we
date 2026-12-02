"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import clsx from "clsx";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/lib/content";

type FormValues = {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  message: string;
};

const serviceOptions = [
  "Emergency Plumbing",
  "Drain Cleaning",
  "Leak Detection",
  "Water Heater Services",
  "Bathroom Plumbing",
  "Pipe Repair & Installation",
  "Something Else",
];

const inputClasses =
  "w-full rounded-sm border border-navy/15 bg-white px-4 py-3 text-[15px] text-navy placeholder:text-navy/35 transition-colors focus:border-copper focus:outline-none";

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const onSubmit = async () => {
    setStatus("idle");
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-navy py-28">
      <Container className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <SectionHeading tone="light" heading="Let's Get Your Plumbing Sorted." />

          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <input
                  className={inputClasses}
                  placeholder="Full name"
                  aria-label="Full name"
                  {...register("name", { required: "Your name is required" })}
                />
                {errors.name ? (
                  <p className="mt-1.5 text-xs text-copper">{errors.name.message}</p>
                ) : null}
              </div>
              <div>
                <input
                  className={inputClasses}
                  placeholder="Phone number"
                  aria-label="Phone number"
                  {...register("phone", { required: "A phone number is required" })}
                />
                {errors.phone ? (
                  <p className="mt-1.5 text-xs text-copper">{errors.phone.message}</p>
                ) : null}
              </div>
            </div>

            <div>
              <input
                type="email"
                className={inputClasses}
                placeholder="Email address"
                aria-label="Email address"
                {...register("email", {
                  required: "An email address is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />
              {errors.email ? (
                <p className="mt-1.5 text-xs text-copper">{errors.email.message}</p>
              ) : null}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <select
                  className={clsx(inputClasses, "appearance-none")}
                  defaultValue=""
                  aria-label="Service required"
                  {...register("service", { required: "Select a service" })}
                >
                  <option value="" disabled>
                    Service required
                  </option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service ? (
                  <p className="mt-1.5 text-xs text-copper">{errors.service.message}</p>
                ) : null}
              </div>
              <div>
                <input
                  className={inputClasses}
                  placeholder="Property location"
                  aria-label="Property location"
                  {...register("location", { required: "Property location is required" })}
                />
                {errors.location ? (
                  <p className="mt-1.5 text-xs text-copper">{errors.location.message}</p>
                ) : null}
              </div>
            </div>

            <div>
              <textarea
                className={clsx(inputClasses, "min-h-[120px] resize-none")}
                placeholder="Tell us what's going on"
                aria-label="Message"
                {...register("message", { required: "Please add a short message" })}
              />
              {errors.message ? (
                <p className="mt-1.5 text-xs text-copper">{errors.message.message}</p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 inline-flex items-center justify-center rounded-sm bg-copper px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-copper-dark disabled:opacity-60"
            >
              {isSubmitting ? "Sending…" : "Request a Free Quote"}
            </button>

            {status === "success" ? (
              <div className="flex items-start gap-3 rounded-sm border border-white/15 bg-white/5 p-4 text-sm text-white/80">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-copper" />
                <p>
                  Form validated successfully. This is a demo site with no
                  connected backend — no request has actually been sent to a
                  real business.
                </p>
              </div>
            ) : null}
          </form>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-sm border border-white/10 bg-white/5 p-8">
            <h3 className="font-display text-xl font-semibold text-white">
              Contact Information
            </h3>
            <ul className="mt-6 flex flex-col gap-5 text-[15px] text-white/75">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                <a href={business.phoneHref} className="hover:text-white">
                  {business.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                <a href={`mailto:${business.email}`} className="hover:text-white">
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                <div>
                  {business.hours.map((row) => (
                    <p key={row.label}>
                      <span className="text-white/50">{row.label}:</span>{" "}
                      {row.value}
                    </p>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                {business.addressLine}
              </li>
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
