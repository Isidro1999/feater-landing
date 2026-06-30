"use client";

import { FormEvent, useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { CONTACT_SECTION_ID } from "@/data/landing";

export function FinalCTA() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nombre = data.get("nombre") as string;
    const empresa = data.get("empresa") as string;
    const email = data.get("email") as string;
    const mensaje = data.get("mensaje") as string;

    const subject = encodeURIComponent(`Demo Feater — ${empresa || nombre}`);
    const body = encodeURIComponent(
      `Nombre: ${nombre}\nEmpresa: ${empresa}\nEmail: ${email}\n\nMensaje:\n${mensaje}`,
    );

    window.location.href = `mailto:contacto@feater.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id={CONTACT_SECTION_ID} className="relative py-24 sm:py-32">
      <div className="feater-line-h absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-feater-red/20 bg-gradient-to-br from-feater-bordeaux/25 via-black to-black">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-feater-red/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-feater-bordeaux/20 blur-[80px]" />

          <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
            <FadeIn>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-feater-red">
                Empezá hoy
              </p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-feater-white sm:text-4xl lg:text-5xl">
                ¿Tu contenido sigue viviendo en carpetas?
              </h2>
              <p className="mt-6 text-base leading-relaxed text-feater-gray sm:text-lg">
                Agendemos una demo y veamos cómo convertirlo en una plataforma digital propia,
                ordenada y lista para crecer.
              </p>
              <p className="mt-6 max-w-sm border-l border-feater-red/40 pl-4 text-sm text-feater-gray/80">
                Del caos al orden. Del archivo a la experiencia.
              </p>
            </FadeIn>

            <FadeIn delay={0.15}>
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-sm sm:p-8"
              >
                <div className="space-y-4">
                  <div>
                    <label htmlFor="nombre" className="mb-1.5 block text-xs text-feater-gray">
                      Nombre
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      required
                      className="w-full rounded-xl border border-white/10 bg-black/60 px-4 py-2.5 text-sm text-feater-white placeholder:text-feater-gray/40 outline-none transition-colors focus:border-feater-red/50"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label htmlFor="empresa" className="mb-1.5 block text-xs text-feater-gray">
                      Empresa
                    </label>
                    <input
                      id="empresa"
                      name="empresa"
                      type="text"
                      className="w-full rounded-xl border border-white/10 bg-black/60 px-4 py-2.5 text-sm text-feater-white placeholder:text-feater-gray/40 outline-none transition-colors focus:border-feater-red/50"
                      placeholder="Tu organización"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs text-feater-gray">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-xl border border-white/10 bg-black/60 px-4 py-2.5 text-sm text-feater-white placeholder:text-feater-gray/40 outline-none transition-colors focus:border-feater-red/50"
                      placeholder="tu@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="mensaje" className="mb-1.5 block text-xs text-feater-gray">
                      Mensaje
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows={3}
                      className="w-full resize-none rounded-xl border border-white/10 bg-black/60 px-4 py-2.5 text-sm text-feater-white placeholder:text-feater-gray/40 outline-none transition-colors focus:border-feater-red/50"
                      placeholder="¿Qué contenido necesitás organizar?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-feater-red px-6 py-3 text-sm font-medium text-feater-white transition-all duration-300 hover:bg-feater-bordeaux"
                  >
                    Solicitar demo
                  </button>
                  {submitted && (
                    <p className="text-center text-xs text-feater-gray">
                      Se abrirá tu cliente de correo. Pronto integraremos un CRM.
                    </p>
                  )}
                </div>
              </form>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
