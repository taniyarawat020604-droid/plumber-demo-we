import Image from "next/image";
import { Check } from "lucide-react";
import { images } from "@/assets/images";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

const points = [
  "Experienced professionals",
  "Quality materials",
  "Customer-first service",
];

export function About() {
  return (
    <section id="about" className="bg-ivory py-28">
      <Container className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src={images["about-bathroom"]}
              alt="A recently completed bathroom installation featuring a freestanding tub and walk-in shower"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div>
          <SectionHeading heading="Your Local Plumbing Experts. Here When You Need Us." />
          <p className="mt-6 text-lg leading-relaxed text-navy/70">
            At FlowCraft Plumbing, we believe every homeowner deserves
            dependable service and quality workmanship. Our team combines
            years of practical experience with a customer-first approach to
            deliver plumbing solutions that last.
          </p>

          <ul className="mt-8 flex flex-col gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-navy">
                <Check className="h-5 w-5 shrink-0 text-copper" strokeWidth={2.25} />
                <span className="font-medium">{point}</span>
              </li>
            ))}
          </ul>

          <ButtonLink href="#contact" variant="outline" className="mt-10">
            More About Us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
