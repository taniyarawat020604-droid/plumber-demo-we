import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/lib/content";

export function TrustBar() {
  return (
    <section className="border-b border-navy/10 bg-ivory py-12">
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 divide-y divide-navy/10 lg:grid-cols-4 lg:divide-y-0 lg:divide-x">
            {stats.map((stat) => (
              <div key={stat.label} className="px-2 py-6 text-center first:pt-0 lg:py-0">
                <p className="font-display text-3xl font-bold text-navy lg:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-navy/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <p className="mt-8 text-center text-xs text-navy/40">
          Demo statistics for illustration — replace with verified business
          figures before launch.
        </p>
      </Container>
    </section>
  );
}
