"use client";

import {
  Layers,
  LayoutGrid,
  Palette,
  Search,
  Shield,
  Users,
  type LucideIcon,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { Eyebrow } from "@/components/ui/BrandElements";
import { features } from "@/data/landing";
import { CONTENT_HUB } from "@/data/contentHub";

const iconMap: Record<string, LucideIcon> = {
  search: Search,
  palette: Palette,
  shield: Shield,
  layers: Layers,
  layout: LayoutGrid,
  users: Users,
};

export function FeaturesSection() {
  const FeaturedIcon = iconMap[features.featured.icon];
  const VisualIcon = iconMap[features.visual.icon];

  return (
    <section className="relative py-24 sm:py-32">
      <div className="feater-line-h absolute inset-x-0 top-0" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <FadeIn>
          <Eyebrow>Funcionalidades</Eyebrow>
          <h2 className="mt-6 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-feater-white sm:text-4xl">
            Buscar, filtrar, mostrar y controlar. Sin inventar un sistema nuevo cada vez.
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {/* Featured */}
          <FadeIn className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-feater-red/20 bg-gradient-to-br from-feater-bordeaux/20 via-black to-black p-7 sm:p-8">
              <div>
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-feater-red/20 text-feater-red">
                  <FeaturedIcon className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-semibold text-feater-white">
                  {features.featured.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-feater-gray">
                  {features.featured.text}
                </p>
              </div>
              <div className="mt-8 rounded-xl border border-white/10 bg-black/50 p-4">
                <div className="flex items-center gap-2 rounded-lg border border-feater-red/20 bg-feater-red/5 px-3 py-2">
                  <Search className="h-3.5 w-3.5 text-feater-red" />
                  <span className="text-xs text-feater-gray">{CONTENT_HUB.searchPlaceholder}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {CONTENT_HUB.filterLabels.map((f, i) => (
                    <span
                      key={f}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] ${
                        i === 0
                          ? "bg-feater-red/20 text-feater-white"
                          : "border border-white/10 text-feater-gray"
                      }`}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Secondary 2x2 */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {features.secondary.map((feature, i) => {
              const Icon = iconMap[feature.icon];
              return (
                <FadeIn key={feature.title} delay={0.05 * (i + 1)}>
                  <div className="h-full rounded-2xl border border-white/8 bg-white/[0.02] p-5 transition-colors hover:border-white/15">
                    <Icon className="mb-3 h-4 w-4 text-feater-red" />
                    <h3 className="text-sm font-semibold text-feater-white">{feature.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-feater-gray">
                      {feature.text}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          {/* Contenido ordenado */}
          <FadeIn className="lg:col-span-12" delay={0.2}>
            <div className="grid overflow-hidden rounded-2xl border border-white/8 lg:grid-cols-[1fr_1.2fr]">
              <div className="border-b border-white/8 p-7 sm:p-8 lg:border-b-0 lg:border-r">
                <VisualIcon className="mb-4 h-5 w-5 text-feater-red" />
                <h3 className="text-xl font-semibold text-feater-white">
                  {features.visual.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-feater-gray">
                  {features.visual.text}
                </p>
              </div>
              <div className="bg-black/40 p-5 sm:p-6">
                <p className="mb-3 text-[10px] uppercase tracking-wider text-feater-red">
                  Feater Content Hub
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {CONTENT_HUB.allTitles.map((title, i) => (
                    <div
                      key={title}
                      className={`rounded-lg border border-white/8 p-2.5 ${
                        i === 0 ? "border-feater-red/25 bg-feater-red/10" : "bg-white/[0.03]"
                      }`}
                    >
                      <div className="mb-2 h-6 rounded bg-white/8" />
                      <p className="truncate text-[10px] text-feater-gray">{title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
