import type { Metadata } from 'next';
import { LegalPage, type LegalDoc } from '@/components/sections/LegalPage';
import type { Locale } from '@/types';

const DOCS: Record<Locale, LegalDoc> = {
  es: {
    label: 'Legal',
    title: 'Términos y condiciones',
    updated: 'Última actualización: 16 de octubre de 2026',
    intro: 'Estos términos regulan el uso de este sitio. Cada proyecto con Noster Labs se rige además por su propia propuesta, que define alcance, plazos, precio y entregables.',
    sections: [
      { h: 'Uso del sitio', p: ['El sitio presenta nuestros servicios y trabajos. Podés navegarlo y contactarnos libremente. No está permitido usarlo para enviar contenido ilegal, spam o intentar dañar su funcionamiento.'] },
      { h: 'Propuestas y proyectos', p: ['La información del sitio es orientativa y no es una oferta vinculante. Las condiciones de cada proyecto se acuerdan por escrito en una propuesta aceptada por ambas partes; si algo de esa propuesta contradice estos términos, vale la propuesta.'] },
      { h: 'Propiedad intelectual', p: ['Los textos, el diseño, la marca y el logo de Noster Labs nos pertenecen. No podés copiarlos ni usarlos sin permiso escrito.', 'La titularidad de lo que desarrollamos para cada cliente se define en su propuesta.'] },
      { h: 'Portafolio', p: ['Los proyectos que mostramos pertenecen a sus clientes y se publican con su autorización. Las marcas y nombres comerciales son de sus respectivos dueños.'] },
      { h: 'Enlaces externos', p: ['El sitio enlaza a servicios de terceros, como WhatsApp o GitHub. No controlamos esos servicios ni respondemos por su contenido o sus políticas.'] },
      { h: 'Responsabilidad', p: ['Hacemos lo posible para que el sitio esté disponible y su información sea correcta, pero puede tener interrupciones o errores. No respondemos por daños derivados del uso del sitio, en la medida en que la ley lo permita.'] },
      { h: 'Ley aplicable', p: ['Estos términos se rigen por las leyes de la República Argentina.'] },
      { h: 'Contacto', p: ['Para cualquier consulta sobre estos términos, escribinos a info@nosterlabs.com.'] },
    ],
  },
  en: {
    label: 'Legal',
    title: 'Terms and conditions',
    updated: 'Last updated: October 16, 2026',
    intro: 'These terms govern the use of this site. Each project with Noster Labs is also governed by its own proposal, which sets scope, timeline, price and deliverables.',
    sections: [
      { h: 'Use of the site', p: ['The site presents our services and work. You are free to browse it and contact us. You may not use it to send illegal content or spam, or to try to disrupt it.'] },
      { h: 'Proposals and projects', p: ['Information on the site is for guidance and is not a binding offer. The terms of each project are agreed in writing in a proposal accepted by both parties; where that proposal contradicts these terms, the proposal prevails.'] },
      { h: 'Intellectual property', p: ['The text, design, brand and logo of Noster Labs belong to us. You may not copy or use them without written permission.', 'Ownership of the work we build for each client is set in their proposal.'] },
      { h: 'Portfolio', p: ['The projects we show belong to their clients and are published with their permission. Brands and trade names belong to their respective owners.'] },
      { h: 'External links', p: ['The site links to third-party services such as WhatsApp or GitHub. We do not control those services and are not responsible for their content or policies.'] },
      { h: 'Liability', p: ['We work to keep the site available and its information accurate, but it may have outages or errors. To the extent the law allows, we are not liable for damages arising from use of the site.'] },
      { h: 'Governing law', p: ['These terms are governed by the laws of the Argentine Republic.'] },
      { h: 'Contact', p: ['For any question about these terms, write to info@nosterlabs.com.'] },
    ],
  },
};

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return { title: `${DOCS[lang as Locale].title} | Noster Labs` };
}

export default async function TermsPage({ params }: Props) {
  const { lang } = await params;
  return <LegalPage doc={DOCS[lang as Locale]} />;
}
