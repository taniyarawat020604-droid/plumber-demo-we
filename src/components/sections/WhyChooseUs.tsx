import Image from "next/image";
import { BadgeCheck, Clock, ShieldCheck, Wrench } from "lucide-react";
import { images } from "@/assets/images";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChooseUs } from "@/lib/content";

const icons = [Wrench, BadgeCheck, Clock, ShieldCheck];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-navy py-28">
      <div
        className="pointer-events-none absolute -right-24 top-0 h-full w-[40%] opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 38px, currentColor 39px), repeating-linear-gradient(90deg, transparent, transparent 38px, currentColor 39px)",
          color: "var(--color-sage)",
        }}
      />

      <Container className="relative grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <SectionHeading
            tone="light"
            heading="Good Plumbing Is About More Than Fixing Pipes."
            description="It's about showing up when you need us, doing the job right, and treating your home with respect."
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {whyChooseUs.map((item, index) => {
              const Icon = icons[index];
              return (
                <Reveal key={item.title} delay={index * 0.08}>
                  <div className="border-l border-white/15 pl-5">
                    <Icon className="h-6 w-6 text-copper" strokeWidth={1.75} />
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm lg:aspect-[3/4]">
            <Image
              src={images["why-choose-us-plumber"]}
              alt="A FlowCraft plumber selecting a pipe cutting tool from a fully stocked workshop wall"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
