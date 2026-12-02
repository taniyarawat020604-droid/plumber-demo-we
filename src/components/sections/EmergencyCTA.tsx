import Image from "next/image";
import { Phone } from "lucide-react";
import { images } from "@/assets/images";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { business } from "@/lib/content";

export function EmergencyCTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-24">
      <div className="absolute inset-0">
        <Image
          src={images["emergency-valve"]}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/80" />
      </div>

      <Container className="relative flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
        <Reveal className="max-w-xl">
          <p className="text-sm font-semibold text-copper">Available 24/7</p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-tight text-white">
            Got a Plumbing Emergency?
          </h2>
          <p className="mt-4 text-white/70">
            Don&apos;t wait for a small problem to become a big one. Our team
            is ready to help, day or night.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="flex flex-col items-start gap-5 lg:items-end">
          <a
            href={business.phoneHref}
            className="font-display text-4xl font-bold text-white transition-colors hover:text-copper lg:text-5xl"
          >
            {business.phoneDisplay}
          </a>
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2 rounded-sm bg-copper px-8 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-copper-dark"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
