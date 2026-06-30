export const navLinks = [
  { label: "Producto", href: "#producto" },
  { label: "Experiencias", href: "#experiencias" },
  { label: "Cómo trabajamos", href: "#proceso" },
] as const;

export const clientLogos = [
  "ONREMAX",
  "Buenos Aires Ciudad",
  "Luigi Bosca",
  "Boca",
  "River",
  "BA Espacios",
  "Kolapse",
  "Pública",
] as const;

export const problemCards = [
  {
    number: "01",
    title: "Contenido disperso",
    text: "Materiales repartidos entre carpetas, links, drives y sistemas que no se hablan entre sí.",
  },
  {
    number: "02",
    title: "Búsqueda lenta",
    text: "Equipos que pierden tiempo buscando archivos, versiones, fechas, campañas o materiales específicos.",
  },
  {
    number: "03",
    title: "Experiencias improvisadas",
    text: "Contenido valioso presentado en formatos poco claros, difíciles de navegar o poco alineados a la marca.",
  },
] as const;

export const experiences = [
  {
    title: "Banco audiovisual",
    text: "Centralizá fotos, videos, reels y piezas de comunicación en una biblioteca visual con búsqueda y filtros.",
    visual: "grid" as const,
  },
  {
    title: "Canal para eventos",
    text: "Reuní charlas, fotos, oradores, presentaciones y materiales posteriores en una experiencia ordenada y fácil de compartir.",
    visual: "timeline" as const,
  },
  {
    title: "Catálogo digital",
    text: "Mostrá productos, espacios, colecciones o activos comerciales en una plataforma visual y navegable.",
    visual: "catalog" as const,
  },
  {
    title: "Archivo institucional",
    text: "Convertí años de contenido en una biblioteca consultable por fecha, tema, persona, campaña o categoría.",
    visual: "archive" as const,
  },
  {
    title: "Portal privado",
    text: "Compartí materiales con equipos, clientes o comunidades específicas, con accesos y permisos definidos.",
    visual: "private" as const,
  },
  {
    title: "Biblioteca de marca",
    text: "Organizá campañas, piezas, assets, documentos y recursos de identidad en un solo lugar.",
    visual: "brand" as const,
  },
] as const;

export const beforeItems = [
  "Carpetas dispersas",
  "Links difíciles de encontrar",
  "Materiales sin criterio común",
  "Accesos poco claros",
  "Contenido que se pierde",
] as const;

export const afterItems = [
  "Plataforma propia",
  "Búsqueda y filtros",
  "Categorías y etiquetas",
  "Accesos definidos",
  "Contenido listo para consultar y compartir",
] as const;

export const features = {
  featured: {
    title: "Buscador y filtros",
    text: "Encontrá materiales por texto, fecha, categoría, etiqueta, tipo de contenido o criterio definido para tu organización.",
    icon: "search" as const,
  },
  secondary: [
    {
      title: "Identidad propia",
      text: "Cada canal se adapta visualmente a la marca y experiencia que necesita cada organización.",
      icon: "palette" as const,
    },
    {
      title: "Accesos y permisos",
      text: "Definí si tu plataforma será pública, privada o cerrada, y qué ve cada usuario.",
      icon: "shield" as const,
    },
    {
      title: "Experiencia visual",
      text: "Homes, grillas, carruseles, bloques destacados y catálogos navegables.",
      icon: "layout" as const,
    },
    {
      title: "Acompañamiento Feater",
      text: "Te ayudamos a estructurar, configurar, publicar y mantener tu canal.",
      icon: "users" as const,
    },
  ],
  visual: {
    title: "Contenido ordenado",
    text: "Organizá videos, imágenes, documentos, publicaciones, productos, catálogos, links, playlists y materiales destacados.",
    icon: "layers" as const,
  },
} as const;

export const processSteps = [
  {
    number: "01",
    title: "Relevamos",
    text: "Entendemos qué contenido tenés, quién lo usa y qué objetivo tiene el canal.",
  },
  {
    number: "02",
    title: "Ordenamos",
    text: "Definimos secciones, categorías, filtros, permisos y lógica de navegación.",
  },
  {
    number: "03",
    title: "Armamos",
    text: "Configuramos la experiencia con identidad visual, templates y contenidos iniciales.",
  },
  {
    number: "04",
    title: "Acompañamos",
    text: "Publicamos la plataforma y te ayudamos a mantenerla actualizada.",
  },
] as const;

export const footerLinks = [
  { label: "Producto", href: "#producto" },
  { label: "Experiencias", href: "#experiencias" },
  { label: "Demo", href: "#contacto" },
  { label: "Contacto", href: "#contacto" },
] as const;

export const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Instagram", href: "https://instagram.com" },
] as const;

export const CONTACT_SECTION_ID = "contacto";
