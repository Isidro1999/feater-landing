"use client";

import { Check, X } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { Eyebrow } from "@/components/ui/BrandElements";
import { afterItems, beforeItems } from "@/data/landing";
import { CONTENT_HUB } from "@/data/contentHub";

export function BeforeAfterSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="feater-line-h absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <FadeIn>
          <Eyebrow>Antes / después</Eyebrow>
          <h2 className="mt-6 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-feater-white sm:text-4xl">
            De archivos sueltos a una experiencia lista para usar.
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Antes */}
          <FadeIn>
            <div className="relative h-full overflow-hidden rounded-2xl border border-white/8 bg-black/60 p-7 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-wider text-feater-gray">
                Antes
              </p>
              <ul className="mt-6 space-y-4">
                {beforeItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/5 text-feater-gray">
                      <X className="h-3 w-3" />
                    </span>
                    <span className="text-sm text-feater-gray">{item}</span>
                  </li>
                ))}
              </ul>
              {/* Chaotic visual */}
              <div className="pointer-events-none absolute -right-4 bottom-4 opacity-40">
                <div className="relative h-32 w-40">
                  <div className="absolute left-0 top-0 h-12 w-20 rotate-[-8deg] rounded-lg border border-dashed border-white/15 bg-white/[0.02]" />
                  <div className="absolute left-8 top-6 h-10 w-24 rotate-[4deg] rounded-lg border border-dashed border-white/15 bg-white/[0.02]" />
                  <div className="absolute left-4 top-14 h-14 w-16 rotate-[-3deg] rounded-lg border border-dashed border-white/15 bg-white/[0.02]" />
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Con Feater */}
          <FadeIn delay={0.12}>
            <div className="relative h-full overflow-hidden rounded-2xl border border-feater-red/25 bg-gradient-to-br from-feater-bordeaux/15 to-black p-7 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-wider text-feater-red">
                Con Feater
              </p>
              <ul className="mt-6 space-y-4">
                {afterItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-feater-red/20 text-feater-red">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-sm text-feater-white">{item}</span>
                  </li>
                ))}
              </ul>
              {/* Ordered visual — Content Hub tags */}
              <div className="mt-8 flex flex-wrap gap-1.5">
                {CONTENT_HUB.tags.slice(0, 6).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-feater-red/20 bg-feater-red/10 px-2.5 py-0.5 text-[10px] text-feater-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="col-span-2 h-12 rounded-lg bg-gradient-to-r from-feater-red/25 to-feater-bordeaux/15" />
                <div className="h-12 rounded-lg bg-white/8" />
                <div className="h-8 rounded bg-white/6" />
                <div className="h-8 rounded bg-white/6" />
                <div className="h-8 rounded bg-white/6" />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
