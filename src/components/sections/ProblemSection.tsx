"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { Eyebrow, SectionNumber } from "@/components/ui/BrandElements";
import { problemCards } from "@/data/landing";

export function ProblemSection() {
  return (
    <section id="producto" className="relative py-24 sm:py-32">
      <div className="feater-line-h absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <FadeIn>
            <Eyebrow>El problema</Eyebrow>
            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-feater-white sm:text-4xl lg:text-[2.75rem]">
              Tu contenido está. El problema es encontrarlo, ordenarlo y compartirlo.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-feater-gray">
              Videos en carpetas, fotos en drives, documentos en links sueltos y materiales
              valiosos que nadie encuentra cuando los necesita.
            </p>
          </FadeIn>

          <StaggerContainer className="space-y-4">
            {problemCards.map((card) => (
              <StaggerItem key={card.number}>
                <div className="group relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-r from-white/[0.04] to-transparent p-6 transition-colors hover:border-feater-red/25 sm:p-7">
                  <div className="pointer-events-none absolute -right-4 -top-6 opacity-60 transition-opacity group-hover:opacity-100">
                    <SectionNumber number={card.number} />
                  </div>
                  <div className="relative">
                    <p className="mb-2 font-mono text-xs text-feater-red">{card.number}</p>
                    <h3 className="text-xl font-semibold text-feater-white">{card.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-feater-gray">
                      {card.text}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
