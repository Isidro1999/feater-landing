"use client";

import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/BrandElements";
import { FadeIn } from "@/components/ui/FadeIn";
import { ContentHubPreview } from "@/components/ui/ContentHubPreview";
import { CONTACT_SECTION_ID } from "@/data/landing";

export function SolutionSection() {
  return (
    <section className="section-alt relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 feater-glow-bordeaux opacity-40" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <Eyebrow>La solución</Eyebrow>
            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-feater-white sm:text-4xl lg:text-[2.75rem]">
              Todo lo que hoy vive en carpetas, convertido en un canal claro.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-feater-gray sm:text-lg">
              Con Feater podés crear un canal propio, con tu identidad, tus secciones, tus
              contenidos y tus reglas de acceso.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-feater-gray/80">
              Centralizá materiales, organizalos con una lógica clara y mostralos en una
              plataforma profesional, simple de navegar y preparada para crecer.
            </p>
            <div className="mt-8">
              <Button href={`#${CONTACT_SECTION_ID}`}>Agendar demo</Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="relative">
              <div className="pointer-events-none absolute -inset-4 feater-glow opacity-60" />
              <ContentHubPreview variant="compact" showSidebar={false} />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
