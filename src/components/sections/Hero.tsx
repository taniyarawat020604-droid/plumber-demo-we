"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { images } from "@/assets/images";
import { Container } from "@/components/ui/Container";
import { business } from "@/lib/content";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[94vh] items-stretch overflow-hidden bg-navy lg:min-h-screen"
    >
      <div className="absolute inset-0">
        <Image
          src={images["hero-plumber"]}
          alt="A FlowCraft plumber working beneath a kitchen sink, inspecting the supply lines with a wrench"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/10" />
      </div>

      <Container className="relative flex w-full flex-col justify-center pt-28 pb-20">
        <div className="grid items-end gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 28 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-display text-balance leading-[0.98] tracking-tight text-white">
              <span className="block text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium text-white/80">
                Plumbing Problems?
              </span>
              <span className="block text-[clamp(3rem,7vw,5.5rem)] font-bold">
                Consider Them Solved.
              </span>
            </h1>

            <p className="mt-7 max-w-md text-lg leading-relaxed text-white/75">
              Reliable plumbing solutions, expert workmanship, and honest
              pricing. Keeping homes running smoothly, one repair at a time.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-sm bg-copper px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-copper-dark"
              >
                Book a Plumber
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center rounded-sm border border-white/30 px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-navy"
              >
                Explore Our Services
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-white/60">
              <ShieldCheck className="h-4 w-4 text-copper" />
              Trusted by homeowners across {business.city}
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 28 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="ml-auto w-full max-w-[280px] rounded-sm border border-white/15 bg-navy/60 p-5 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-copper">
                Available 24/7
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-white">
                Emergency Plumbing Support
              </p>
              <a
                href={business.phoneHref}
                className="mt-3 inline-block text-sm font-medium text-white/70 underline-offset-4 hover:text-white hover:underline"
              >
                {business.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </div>
      </Container>

      {!reduceMotion ? (
        <motion.div
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 sm:flex"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
          <span className="h-9 w-px bg-white/40" />
        </motion.div>
      ) : null}
    </section>
  );
}
