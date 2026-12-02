import Link from "next/link";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { business, nav, services } from "@/lib/content";

const currentYear = 2026;

export function Footer() {
  return (
    <footer className="bg-charcoal pt-20 pb-10 text-white/70">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link href="#home" className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <LogoMark className="h-7 w-7 text-copper" />
              FLOWCRAFT
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Reliable residential plumbing for the greater {business.city} area —
              honest pricing, licensed technicians, and work that lasts.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href={business.social.facebook} aria-label="Facebook" className="transition-colors hover:text-copper">
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a href={business.social.instagram} aria-label="Instagram" className="transition-colors hover:text-copper">
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a href={business.social.linkedin} aria-label="LinkedIn" className="transition-colors hover:text-copper">
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-white">Navigation</h4>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-copper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-white">Services</h4>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href="#services" className="transition-colors hover:text-copper">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              <li>
                <a href={business.phoneHref} className="transition-colors hover:text-copper">
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className="transition-colors hover:text-copper">
                  {business.email}
                </a>
              </li>
              <li>{business.addressLine}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {business.name}. All rights
            reserved. Demo site for sales presentation purposes.
          </p>
          <p>Quality Work. Honest Service. Every Time.</p>
        </div>
      </Container>
    </footer>
  );
}
