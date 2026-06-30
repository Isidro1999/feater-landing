"use client";

import { Lock, Calendar, FileText, Play } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { Eyebrow } from "@/components/ui/BrandElements";
import { experiences } from "@/data/landing";

import { CONTENT_HUB } from "@/data/contentHub";

function HubLabel() {
  return (
    <div className="border-b border-white/8 px-3 py-2">
      <span className="text-[8px] font-medium uppercase tracking-wider text-feater-red/80">
        {CONTENT_HUB.name}
      </span>
    </div>
  );
}

function ExperienceVisual({ type }: { type: (typeof experiences)[number]["visual"] }) {
  switch (type) {
    case "grid":
      return (
        <div>
          <HubLabel />
          <div className="grid grid-cols-3 gap-1.5 p-3">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-md ${
                i === 0
                  ? "col-span-2 row-span-2 bg-gradient-to-br from-feater-red/30 to-feater-bordeaux/20"
                  : "bg-white/8"
              }`}
            />
          ))}
          </div>
        </div>
      );
    case "timeline":
      return (
        <div>
          <HubLabel />
          <div className="space-y-2 p-3">
          {["Charla principal", "Galería fotos", "Presentación"].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-feater-red" />
              <div className="flex-1 rounded border border-white/8 bg-white/[0.03] px-2 py-1.5">
                <span className="text-[9px] text-feater-gray">{label}</span>
              </div>
              {i === 0 && <Play className="h-3 w-3 text-feater-red" />}
            </div>
          ))}
          </div>
        </div>
      );
    case "catalog":
      return (
        <div>
          <HubLabel />
          <div className="grid grid-cols-2 gap-1.5 p-3">
          {["Producto A", "Producto B", "Espacio 1", "Colección"].map((label) => (
            <div key={label} className="rounded-md border border-white/8 bg-white/[0.03] p-2">
              <div className="mb-1.5 h-8 rounded bg-white/8" />
              <span className="text-[9px] text-feater-gray">{label}</span>
            </div>
          ))}
          </div>
        </div>
      );
    case "archive":
      return (
        <div>
          <HubLabel />
          <div className="p-3">
          <div className="mb-2 flex gap-1">
            {["2024", "2025", "2026"].map((y, i) => (
              <span
                key={y}
                className={`rounded px-2 py-0.5 text-[9px] ${
                  i === 2 ? "bg-feater-red/20 text-feater-white" : "text-feater-gray"
                }`}
              >
                {y}
              </span>
            ))}
          </div>
          <div className="space-y-1">
            {["Archivo histórico", "Campaña institucional"].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded border border-white/8 px-2 py-1.5"
              >
                <Calendar className="h-3 w-3 text-feater-red" />
                <span className="text-[9px] text-feater-gray">{item}</span>
              </div>
            ))}
          </div>
          </div>
        </div>
      );
    case "private":
      return (
        <div>
          <HubLabel />
          <div className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <Lock className="h-3 w-3 text-feater-red" />
            <span className="text-[9px] text-feater-red">Acceso restringido</span>
          </div>
          <div className="space-y-1.5">
            {["Equipo interno", "Clientes", "Comunidad"].map((group, i) => (
              <div
                key={group}
                className="flex items-center justify-between rounded border border-white/8 px-2 py-1.5"
              >
                <span className="text-[9px] text-feater-gray">{group}</span>
                <span
                  className={`text-[8px] uppercase ${
                    i === 0 ? "text-feater-red" : "text-feater-gray/60"
                  }`}
                >
                  {i === 0 ? "Activo" : "Limitado"}
                </span>
              </div>
            ))}
          </div>
          </div>
        </div>
      );
    case "brand":
      return (
        <div>
          <HubLabel />
          <div className="p-3">
          <div className="mb-2 flex flex-wrap gap-1">
            {["Campaña", "Assets", "Identidad", "Docs"].map((tag, i) => (
              <span
                key={tag}
                className={`rounded-full px-2 py-0.5 text-[8px] ${
                  i === 0
                    ? "bg-feater-red/20 text-feater-white"
                    : "border border-white/10 text-feater-gray"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="flex items-center gap-1.5 rounded border border-white/8 p-2">
              <FileText className="h-3 w-3 text-feater-gray" />
              <span className="text-[9px] text-feater-gray">Piezas 2026</span>
            </div>
            <div className="h-10 rounded bg-white/8" />
          </div>
          </div>
        </div>
      );
  }
}

export function ExperiencesSection() {
  return (
    <section id="experiencias" className="section-dark relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 feater-glow opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <FadeIn>
          <Eyebrow>Experiencias</Eyebrow>
          <h2 className="mt-6 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-feater-white sm:text-4xl">
            Un canal distinto para cada forma de usar tu contenido.
          </h2>
          <p className="mt-5 max-w-xl text-base text-feater-gray">
            Feater se adapta al tipo de contenido que necesitás ordenar, mostrar y distribuir.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, i) => (
            <StaggerItem key={exp.title}>
              <article
                className={`group overflow-hidden rounded-2xl border border-white/8 bg-black/40 transition-colors hover:border-feater-red/25 ${
                  i === 0 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="border-b border-white/8 bg-white/[0.02]">
                  <ExperienceVisual type={exp.visual} />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-feater-white">{exp.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-feater-gray">{exp.text}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
