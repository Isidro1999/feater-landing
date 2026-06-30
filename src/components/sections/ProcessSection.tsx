"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { Eyebrow, SectionNumber } from "@/components/ui/BrandElements";
import { processSteps } from "@/data/landing";

export function ProcessSection() {
  return (
    <section id="proceso" className="section-alt relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 feater-glow-bordeaux opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <FadeIn>
          <div className="max-w-2xl">
            <Eyebrow>Cómo trabajamos</Eyebrow>
            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-feater-white sm:text-4xl">
              No arrancás de cero. Te ayudamos a darle estructura.
            </h2>
            <p className="mt-5 text-base text-feater-gray">
              No solo te damos una plataforma. Te acompañamos en cada etapa para que tu
              contenido funcione como un canal real.
            </p>
          </div>
        </FadeIn>

        <div className="relative mt-16">
          <div className="feater-line-h absolute left-0 right-0 top-8 hidden lg:block" aria-hidden />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 0.08}>
                <div className="relative">
                  {i < processSteps.length - 1 && (
                    <div
                      className="feater-line-v absolute -bottom-10 left-6 top-16 w-px lg:hidden"
                      aria-hidden
                    />
                  )}

                  <div className="relative mb-4">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-feater-red/30 bg-black">
                      <span className="font-mono text-xs text-feater-red">{step.number}</span>
                    </div>
                    <SectionNumber
                      number={step.number}
                      className="pointer-events-none absolute -right-2 -top-4 hidden opacity-30 lg:block"
                    />
                  </div>

                  <h3 className="text-lg font-semibold text-feater-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-feater-gray">{step.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
