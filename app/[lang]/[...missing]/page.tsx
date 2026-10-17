import { notFound } from 'next/navigation';

// Any unknown path under a locale renders app/[lang]/not-found.tsx with a real 404 status
export default function Missing() {
  notFound();
}
