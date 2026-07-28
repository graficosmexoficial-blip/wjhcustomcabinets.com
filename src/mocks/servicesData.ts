export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}

export const servicesEs: ServiceItem[] = [
  {
    id: "custom-cabinets",
    title: "Gabinetes Personalizados",
    description:
      "Diseñamos y construimos gabinetes personalizados para cocina, baño, closet y cualquier espacio de tu hogar. Cada pieza es elaborada con madera de calidad y acabados que se adaptan a tu estilo.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/34ea0556-47d5-4986-bb35-917e3050956d_compressed_WhatsApp-Image-2026-06-24-at-2.15.35-PM-2.webp",
    icon: "ri-home-smile-line",
  },
  {
    id: "remodeling",
    title: "Remodelaciones Residenciales y Comerciales",
    description:
      "Transformamos espacios completos con remodelaciones que combinan funcionalidad y diseño. Desde cocinas hasta oficinas, hacemos realidad tu visión con altos estándares de calidad.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/6a335de7-1665-4d87-8691-b5596551bc53_compressed_WhatsApp-Image-2026-06-24-at-2.15.35-PM-1.webp",
    icon: "ri-building-line",
  },
  {
    id: "trim-finish",
    title: "Molduras y Acabados Interiores",
    description:
      "Instalación de molduras, baseboards, crown molding y acabados interiores que le dan el toque final de elegancia a cada espacio. Trabajo preciso y limpio en cada detalle.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/aeb02dbf-7315-4827-ad70-f9e9fd68b0c2_compressed_WhatsApp-Image-2026-06-24-at-2.15.38-PM.webp",
    icon: "ri-ruler-line",
  },
];

export const servicesEn: ServiceItem[] = [
  {
    id: "custom-cabinets",
    title: "Custom Cabinets",
    description:
      "We design and build custom cabinets for kitchens, bathrooms, closets and any space in your home. Every piece is crafted with quality wood and finishes tailored to your style.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/34ea0556-47d5-4986-bb35-917e3050956d_compressed_WhatsApp-Image-2026-06-24-at-2.15.35-PM-2.webp",
    icon: "ri-home-smile-line",
  },
  {
    id: "remodeling",
    title: "Residential & Commercial Remodeling",
    description:
      "We transform complete spaces with remodels that combine functionality and design. From kitchens to offices, we bring your vision to life with high quality standards.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/6a335de7-1665-4d87-8691-b5596551bc53_compressed_WhatsApp-Image-2026-06-24-at-2.15.35-PM-1.webp",
    icon: "ri-building-line",
  },
  {
    id: "trim-finish",
    title: "Molding & Interior Finishes",
    description:
      "Installation of molding, baseboards, crown molding and interior finishes that give the final elegant touch to every space. Precise and clean work in every detail.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/aeb02dbf-7315-4827-ad70-f9e9fd68b0c2_compressed_WhatsApp-Image-2026-06-24-at-2.15.38-PM.webp",
    icon: "ri-ruler-line",
  },
];

export const allServicesEs: ServiceItem[] = [
  ...servicesEs,
  {
    id: "plumbing-electrical",
    title: "Plomería y Electricidad",
    description:
      "Contamos con licencias maestras para trabajos de plomería y electricidad. Instalaciones, reparaciones y actualizaciones realizadas con total seguridad y cumplimiento normativo.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/26454839-b390-4782-a83b-7da3116ba923_compressed_magnific_puedes-ponernos-a-nosotro_jSuO5vULD0.webp",
    icon: "ri-drop-line",
  },
  {
    id: "flooring-tile",
    title: "Pisos, Azulejos y Sheetrock",
    description:
      "Instalación profesional de pisos, azulejos y sheetrock/drywall. Trabajamos con una variedad de materiales para darle a cada espacio la durabilidad y estética que merece.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/4cfe93b6-16b3-48e1-ba06-065d0c7e51e8_compressed_WhatsApp-Image-2026-06-24-at-2.15.26-PM.webp",
    icon: "ri-grid-line",
  },
  {
    id: "painting-glass",
    title: "Pintura y Trabajos en Vidrio",
    description:
      "Servicios de pintura interior y exterior con acabados de primera calidad. También realizamos trabajos en vidrio para mamparas, espejos y divisiones con acabados profesionales.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/7d8c99aa-7356-4ea3-84b1-1d6493be57fc_compressed_WhatsApp-Image-2026-06-24-at-2.15.34-PM.webp",
    icon: "ri-brush-line",
  },
];

export const allServicesEn: ServiceItem[] = [
  ...servicesEn,
  {
    id: "plumbing-electrical",
    title: "Plumbing & Electrical",
    description:
      "We hold master licenses for plumbing and electrical work. Installations, repairs and upgrades carried out with full safety and code compliance.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/26454839-b390-4782-a83b-7da3116ba923_compressed_magnific_puedes-ponernos-a-nosotro_jSuO5vULD0.webp",
    icon: "ri-drop-line",
  },
  {
    id: "flooring-tile",
    title: "Flooring, Tile & Sheetrock",
    description:
      "Professional installation of flooring, tile and sheetrock/drywall. We work with a variety of materials to give every space the durability and aesthetics it deserves.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/4cfe93b6-16b3-48e1-ba06-065d0c7e51e8_compressed_WhatsApp-Image-2026-06-24-at-2.15.26-PM.webp",
    icon: "ri-grid-line",
  },
  {
    id: "painting-glass",
    title: "Painting & Glass Work",
    description:
      "Interior and exterior painting services with premium finishes. We also do glass work for shower enclosures, mirrors and partitions with professional finishes.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/7d8c99aa-7356-4ea3-84b1-1d6493be57fc_compressed_WhatsApp-Image-2026-06-24-at-2.15.34-PM.webp",
    icon: "ri-brush-line",
  },
];

export const additionalServicesEs: ServiceItem[] = [
  {
    id: "glass",
    title: "Trabajo en Vidrio y Espejos",
    description:
      "Fabricación e instalación de mamparas, espejos decorativos, puertas de vidrio y divisiones de cristal con acabados profesionales que aportan elegancia y luminosidad a tus espacios.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/7d8c99aa-7356-4ea3-84b1-1d6493be57fc_compressed_WhatsApp-Image-2026-06-24-at-2.15.34-PM.webp",
    icon: "ri-drop-line",
  },
  {
    id: "exterior",
    title: "Trabajos Exteriores y Fachadas",
    description:
      "Remodelación de fachadas, patios, deckings, pergolas y áreas exteriores. Transformamos el exterior de tu propiedad con materiales duraderos y diseño funcional.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/26454839-b390-4782-a83b-7da3116ba923_compressed_magnific_puedes-ponernos-a-nosotro_jSuO5vULD0.webp",
    icon: "ri-building-4-line",
  },
  {
    id: "design",
    title: "Diseño de Interiores Personalizado",
    description:
      "Asesoría integral de diseño de interiores para maximizar espacios, seleccionar materiales y crear ambientes funcionales, cálidos y visualmente impactantes.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/34ea0556-47d5-4986-bb35-917e3050956d_compressed_WhatsApp-Image-2026-06-24-at-2.15.35-PM-2.webp",
    icon: "ri-palette-line",
  },
  {
    id: "lighting",
    title: "Instalación de Iluminación LED",
    description:
      "Diseño e instalación de sistemas de iluminación LED para cocinas, baños, closets y áreas comunes. Eficiencia energética, estilo moderno y control de ambiente.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/aeb02dbf-7315-4827-ad70-f9e9fd68b0c2_compressed_WhatsApp-Image-2026-06-24-at-2.15.38-PM.webp",
    icon: "ri-lightbulb-line",
  },
  {
    id: "maintenance",
    title: "Mantenimiento y Reparaciones",
    description:
      "Servicios de mantenimiento preventivo y correctivo para tu hogar o negocio. Desde pequeñas reparaciones hasta proyectos de larga escala, cubrimos todo.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/55d41564-7d16-4c81-89e9-b3a78d429c6c_compressed_WhatsApp-Image-2026-06-24-at-2.16.41-PM.webp",
    icon: "ri-tools-line",
  },
  {
    id: "flooring",
    title: "Instalación de Pisos",
    description:
      "Colocación de madera, laminado, vinil, cerámica y porcelanato. Pisos que combinan belleza, durabilidad y fácil mantenimiento para cada ambiente de tu hogar.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/7d8c99aa-7356-4ea3-84b1-1d6493be57fc_compressed_WhatsApp-Image-2026-06-24-at-2.15.34-PM.webp",
    icon: "ri-function-line",
  },
];

export const additionalServicesEn: ServiceItem[] = [
  {
    id: "glass",
    title: "Glass & Mirror Work",
    description:
      "Fabrication and installation of shower enclosures, decorative mirrors, glass doors and crystal partitions with professional finishes that add elegance and brightness to your spaces.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/7d8c99aa-7356-4ea3-84b1-1d6493be57fc_compressed_WhatsApp-Image-2026-06-24-at-2.15.34-PM.webp",
    icon: "ri-drop-line",
  },
  {
    id: "exterior",
    title: "Exterior Work & Facades",
    description:
      "Renovation of facades, patios, decking, pergolas and outdoor areas. We transform the exterior of your property with durable materials and functional design.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/26454839-b390-4782-a83b-7da3116ba923_compressed_magnific_puedes-ponernos-a-nosotro_jSuO5vULD0.webp",
    icon: "ri-building-4-line",
  },
  {
    id: "design",
    title: "Custom Interior Design",
    description:
      "Comprehensive interior design consulting to maximize spaces, select materials and create functional, warm and visually impactful environments.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/34ea0556-47d5-4986-bb35-917e3050956d_compressed_WhatsApp-Image-2026-06-24-at-2.15.35-PM-2.webp",
    icon: "ri-palette-line",
  },
  {
    id: "lighting",
    title: "LED Lighting Installation",
    description:
      "Design and installation of LED lighting systems for kitchens, bathrooms, closets and common areas. Energy efficiency, modern style and ambiance control.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/aeb02dbf-7315-4827-ad70-f9e9fd68b0c2_compressed_WhatsApp-Image-2026-06-24-at-2.15.38-PM.webp",
    icon: "ri-lightbulb-line",
  },
  {
    id: "maintenance",
    title: "Maintenance & Repairs",
    description:
      "Preventive and corrective maintenance services for your home or business. From small repairs to large-scale projects, we cover it all.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/55d41564-7d16-4c81-89e9-b3a78d429c6c_compressed_WhatsApp-Image-2026-06-24-at-2.16.41-PM.webp",
    icon: "ri-tools-line",
  },
  {
    id: "flooring",
    title: "Flooring Installation",
    description:
      "Installation of hardwood, laminate, vinyl, ceramic and porcelain tile. Floors that combine beauty, durability and easy maintenance for every room in your home.",
    image:
      "https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/7d8c99aa-7356-4ea3-84b1-1d6493be57fc_compressed_WhatsApp-Image-2026-06-24-at-2.15.34-PM.webp",
    icon: "ri-function-line",
  },
];