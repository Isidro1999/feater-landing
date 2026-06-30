"use client";

import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/BrandElements";
import { ChannelPreview } from "@/components/ui/ChannelPreview";
import { FadeIn } from "@/components/ui/FadeIn";
import { CONTACT_SECTION_ID } from "@/data/landing";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36">
      <div className="pointer-events-none absolute inset-0 feater-glow" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/4 rounded-full bg-feater-bordeaux/10 blur-[120px]" />
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-feater-red/30 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-2xl">
            <FadeIn>
              <Eyebrow>Plataformas digitales para contenido</Eyebrow>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h1 className="mt-6 text-[2.75rem] font-semibold leading-[1.05] tracking-tight text-feater-white sm:text-6xl lg:text-[4.25rem]">
                Del contenido disperso a una{" "}
                <span className="text-feater-red">plataforma propia.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.16}>
              <p className="mt-7 max-w-lg text-base leading-relaxed text-feater-gray sm:text-lg">
                Feater ayuda a empresas, instituciones y equipos a ordenar, mostrar y
                distribuir videos, imágenes, documentos, catálogos y materiales internos en
                experiencias digitales claras, visuales y escalables.
              </p>
            </FadeIn>
            <FadeIn delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button href={`#${CONTACT_SECTION_ID}`}>Agendar demo</Button>
                <Button href="#experiencias" variant="secondary">
                  Ver experiencias
                </Button>
              </div>
            </FadeIn>
            <FadeIn delay={0.32}>
              <p className="mt-8 max-w-md border-l border-feater-red/40 pl-4 text-sm leading-relaxed text-feater-gray/90">
                Tecnología flexible + acompañamiento para ordenar, publicar y mantener tu
                contenido.
              </p>
            </FadeIn>
          </div>

          <div className="relative lg:pl-4">
            <ChannelPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
