"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import clsx from "clsx";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { business, nav } from "@/lib/content";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "bg-ivory/95 shadow-[0_1px_0_0_rgba(16,29,43,0.08)] backdrop-blur"
          : "bg-transparent"
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link
            href="#home"
            className={clsx(
              "flex items-center gap-2 font-display text-lg font-bold tracking-tight transition-colors",
              scrolled || open ? "text-navy" : "text-white"
            )}
          >
            <LogoMark className="h-7 w-7 text-copper" />
            FLOWCRAFT
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "group relative text-[15px] font-medium transition-colors",
                  scrolled ? "text-navy/80 hover:text-navy" : "text-white/85 hover:text-white"
                )}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-copper transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <a
              href={business.phoneHref}
              className={clsx(
                "flex items-center gap-2 text-[15px] font-semibold transition-colors",
                scrolled ? "text-navy" : "text-white"
              )}
            >
              <Phone className="h-4 w-4 text-copper" strokeWidth={2} />
              {business.phoneDisplay}
            </a>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-sm bg-copper px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-copper-dark"
            >
              Get a Free Quote
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={clsx(
              "flex h-10 w-10 items-center justify-center lg:hidden",
              scrolled || open ? "text-navy" : "text-white"
            )}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy/10 bg-ivory lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-6">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-navy/5 py-3.5 text-[17px] font-medium text-navy"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={business.phoneHref}
                className="mt-4 flex items-center gap-2 text-[17px] font-semibold text-navy"
              >
                <Phone className="h-4 w-4 text-copper" />
                {business.phoneDisplay}
              </a>
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center rounded-sm bg-copper px-6 py-3.5 text-[15px] font-semibold text-white"
              >
                Get a Free Quote
              </Link>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
