"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { clientLogos } from "@/data/landing";

export function ClientLogosSection() {
  return (
    <section className="border-y border-white/6 bg-black/40 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <FadeIn>
          <p className="mb-8 text-center text-xs uppercase tracking-[0.2em] text-feater-gray">
            Equipos y organizaciones que confían en Feater
          </p>
        </FadeIn>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-12 lg:gap-x-14">
          {clientLogos.map((name, i) => (
            <FadeIn key={name} delay={i * 0.03}>
              <span className="select-none text-sm font-medium tracking-wide text-white/30 transition-colors duration-300 hover:text-white/55 sm:text-[15px]">
                {name}
              </span>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
