import type { Metadata } from 'next';
import { Services } from '@/components/Services';

const title = 'Servicios — Miguel Guarrochena';
const description = 'Sitios web, aplicaciones a medida y bots de WhatsApp para negocios.';

// Se comparte por enlace: no se lista en buscadores.
export const metadata: Metadata = {
  title,
  description,
  robots: { index: false },
  openGraph: { title, description, type: 'website', locale: 'es_AR', images: '/opengraph-image.png' },
  twitter: { card: 'summary_large_image', title, description, images: '/opengraph-image.png' },
};

export default function ServicesPage() {
  return <Services />;
}
