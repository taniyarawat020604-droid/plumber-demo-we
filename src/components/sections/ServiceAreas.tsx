import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business, serviceAreas } from "@/lib/content";

export function ServiceAreas() {
  return (
    <section className="bg-sage/40 py-28">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            heading="Proudly Serving Our Local Community."
            className="max-w-xl"
          />

          <Reveal delay={0.1}>
            <a
              href={business.phoneHref}
              className="flex items-center gap-3 rounded-sm border border-navy/15 bg-white px-6 py-4 text-sm font-medium text-navy transition-colors hover:border-copper"
            >
              <Phone className="h-4 w-4 text-copper" />
              Not Sure If We Cover Your Area? Give Us a Call.
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-navy/10 bg-navy/10 sm:grid-cols-3 lg:grid-cols-5">
          {serviceAreas.map((area, index) => (
            <Reveal key={area} delay={index * 0.05}>
              <div className="flex h-full items-center gap-3 bg-ivory px-5 py-6">
                <MapPin className="h-4 w-4 shrink-0 text-copper" />
                <span className="font-medium text-navy">{area}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
