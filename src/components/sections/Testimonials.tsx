import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section id="reviews" className="bg-ivory py-28">
      <Container>
        <SectionHeading align="center" heading="Don't Just Take Our Word For It." />

        <div className="mt-14 flex gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              delay={index * 0.1}
              className="min-w-[280px] flex-1 lg:min-w-0"
            >
              <figure className="flex h-full flex-col justify-between rounded-sm border border-navy/10 bg-white p-7">
                <div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-copper text-copper" />
                    ))}
                  </div>
                  <blockquote className="mt-5 text-[15px] leading-relaxed text-navy/75">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-navy/10 pt-5">
                  <p className="font-semibold text-navy">{testimonial.name}</p>
                  <p className="text-sm text-navy/50">{testimonial.location}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-navy/40">
          Demo testimonials for illustration — replace with verified customer
          reviews before launch.
        </p>
      </Container>
    </section>
  );
}
