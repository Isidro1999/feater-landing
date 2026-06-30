import Link from "next/link";
import { footerLinks, socialLinks } from "@/data/landing";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="text-lg font-semibold text-feater-white">Feater</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-feater-gray">
              Plataformas digitales para ordenar, mostrar y distribuir contenido.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-feater-gray">
              Navegación
            </p>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-feater-gray transition-colors hover:text-feater-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-feater-gray">
              Redes
            </p>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-feater-gray transition-colors hover:text-feater-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-xs text-feater-gray">
            © Feater. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
