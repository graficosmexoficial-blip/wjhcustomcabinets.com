# Plascencia Road Services

## 1. Project Description
Plascencia Road Services es un sitio web corporativo para un taller especializado en reparación de camiones en San Bernardino, California. El sitio presenta los servicios, la historia de la empresa, testimonios de clientes y un formulario de cotización. El diseño es oscuro y profesional con acentos dorados.

## 2. Page Structure
- `/` - Home (página principal con todas las secciones)
- `/about` - Nosotros (página sobre la empresa)
- `/services` - Servicios (detalle de servicios)
- `/contact` - Contacto (información de contacto)

## 3. Core Features
- [ ] Hero con video de fondo y formulario de cotización
- [ ] Barra de estadísticas
- [ ] Sección Sobre Nosotros
- [ ] Sección de Servicios con tarjetas
- [ ] Sección Por Qué Elegirnos con barras de progreso
- [ ] Proceso de 4 pasos
- [ ] Testimonios de clientes
- [ ] CTA final
- [ ] Footer completo con mapa
- [ ] Navegación responsive con menú móvil

## 4. Data Model Design
No requiere base de datos. Los datos son estáticos.

## 5. Backend / Third-party Integration Plan
- Formulario de cotización mediante get_form_url
- WhatsApp integration para llamadas rápidas
- Google Maps embed en footer

## 6. Development Phase Plan

### Phase 1: Estructura base y página principal
- Goal: Configurar tailwind, estilos globales, i18n español, layout y navbar/footer
- Deliverable: Navbar, Footer, Hero, StatsBar, About, CTA, Services, WhyUs, Process, Testimonials, FinalCTA

### Phase 2: Páginas adicionales
- Goal: Crear About, Services y Contact pages
- Deliverable: Páginas /about, /services, /contact con contenido y navegación

### Phase 3: SEO y verificación
- Goal: Actualizar meta tags, títulos, SEO local
- Deliverable: SEO optimizado y build exitoso