"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { images } from "@/assets/images";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type Service } from "@/lib/content";

const gridArea: Record<string, string> = {
  "emergency-plumbing": "emergency",
  "drain-cleaning": "drain",
  "leak-detection": "leak",
  "water-heater-services": "heater",
  "bathroom-plumbing": "bath",
  "pipe-repair-installation": "pipe",
};

function ServiceCard({ service }: { service: Service }) {
  const isLarge = service.size === "lg";

  return (
    <Link
      href="#contact"
      style={{ gridArea: gridArea[service.slug] }}
      className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-sm bg-navy"
    >
      <Image
        src={images[service.image as keyof typeof images]}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/10 transition-opacity duration-300 group-hover:from-navy/95" />

      <div className="relative flex flex-col gap-2 p-6 lg:p-7">
        <h3
          className={
            isLarge
              ? "font-display text-2xl font-semibold text-white lg:text-3xl"
              : "font-display text-xl font-semibold text-white"
          }
        >
          {service.title}
        </h3>
        <p
          className={
            isLarge
              ? "max-w-sm text-sm leading-relaxed text-white/75"
              : "max-w-xs text-sm leading-relaxed text-white/70"
          }
        >
          {service.description}
        </p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-copper">
          Learn More
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-ivory py-28">
      <Container>
        <SectionHeading
          heading="Everything Your Plumbing Needs. Under One Roof."
          description="From small leaks to major installations, our experienced team delivers solutions you can depend on."
        />

        <Reveal delay={0.15} className="mt-14">
          <div className="services-grid grid grid-cols-1 gap-3">
            <style>{`
              @media (min-width: 1024px) {
                .services-grid {
                  grid-template-columns: repeat(4, minmax(0, 1fr));
                  grid-template-areas:
                    "emergency emergency drain leak"
                    "emergency emergency heater heater"
                    "bath bath pipe pipe";
                }
              }
            `}</style>
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
