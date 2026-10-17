import type { Metadata } from 'next';
import { LegalPage, type LegalDoc } from '@/components/sections/LegalPage';
import type { Locale } from '@/types';

const DOCS: Record<Locale, LegalDoc> = {
  es: {
    label: 'Legal',
    title: 'Política de privacidad',
    updated: 'Última actualización: 16 de octubre de 2026',
    intro: 'Esta política explica qué datos recibe Noster Labs cuando nos escribís desde este sitio, para qué los usamos y cómo podés pedir que los corrijamos o borremos.',
    sections: [
      { h: 'Qué datos recibimos', p: ['Solo los que vos nos mandás en el formulario de contacto: nombre, correo electrónico y el mensaje. No pedimos otros datos ni los compramos a terceros.'] },
      { h: 'Cómo nos llegan', p: ['El formulario no guarda nada en un servidor propio: arma un mensaje y lo abre en WhatsApp para que lo envíes vos. Desde ese momento el mensaje también queda sujeto a las políticas de WhatsApp (Meta). Si nos escribís por correo, el mensaje queda en nuestra casilla.'] },
      { h: 'Para qué los usamos', p: ['Para responderte, preparar una propuesta y hacer el seguimiento de tu consulta. No los usamos para publicidad, no los vendemos y no los compartimos con terceros, salvo que la ley nos obligue.'] },
      { h: 'Cookies y medición', p: ['Este sitio no usa cookies de seguimiento ni herramientas de analítica. Solo guarda en tu navegador un ajuste técnico: qué nivel de efectos visuales soporta tu dispositivo, para que el sitio cargue más rápido la próxima vez.'] },
      { h: 'Confidencialidad', p: ['Lo que nos contás sobre tu proyecto lo tratamos como confidencial. Si lo necesitás, firmamos un acuerdo de confidencialidad antes de entrar en detalle.'] },
      { h: 'Cuánto tiempo los guardamos', p: ['Mientras dure la conversación o el proyecto, y después solo lo necesario para cumplir obligaciones legales. Podés pedir que los borremos antes.'] },
      { h: 'Tus derechos', p: ['Podés pedir acceso, corrección, actualización o eliminación de tus datos escribiendo a info@nosterlabs.com. Respondemos dentro de los plazos de la Ley 25.326 de Protección de Datos Personales.', 'La Agencia de Acceso a la Información Pública, órgano de control de la Ley 25.326, atiende denuncias y reclamos de quienes vean afectados sus derechos.'] },
      { h: 'Cambios', p: ['Si cambiamos esta política, publicamos la nueva versión en esta página con su fecha.'] },
    ],
  },
  en: {
    label: 'Legal',
    title: 'Privacy policy',
    updated: 'Last updated: October 16, 2026',
    intro: 'This policy explains what data Noster Labs receives when you write to us from this site, what we use it for, and how you can ask us to correct or delete it.',
    sections: [
      { h: 'What we receive', p: ['Only what you send us through the contact form: your name, email address and message. We do not ask for other data or buy it from third parties.'] },
      { h: 'How it reaches us', p: ['The form does not store anything on our own server: it builds a message and opens it in WhatsApp for you to send. From then on the message is also subject to WhatsApp (Meta) policies. If you email us, the message stays in our inbox.'] },
      { h: 'What we use it for', p: ['To reply, prepare a proposal and follow up on your request. We do not use it for advertising, we do not sell it and we do not share it with third parties unless the law requires it.'] },
      { h: 'Cookies and analytics', p: ['This site does not use tracking cookies or analytics tools. It only stores one technical setting in your browser: which level of visual effects your device can handle, so the site loads faster next time.'] },
      { h: 'Confidentiality', p: ['We treat what you tell us about your project as confidential. If you need it, we sign a non-disclosure agreement before going into detail.'] },
      { h: 'How long we keep it', p: ['For as long as the conversation or project lasts, and afterwards only what is needed to meet legal obligations. You can ask us to delete it sooner.'] },
      { h: 'Your rights', p: ['You can request access, correction, update or deletion of your data by writing to info@nosterlabs.com. We reply within the terms set by Argentine Law 25,326 on Personal Data Protection.', 'The Agency for Access to Public Information, the authority that enforces Law 25,326, handles complaints from anyone whose rights are affected.'] },
      { h: 'Changes', p: ['If we change this policy, we publish the new version on this page with its date.'] },
    ],
  },
};

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return { title: `${DOCS[lang as Locale].title} | Noster Labs` };
}

export default async function PrivacyPage({ params }: Props) {
  const { lang } = await params;
  return <LegalPage doc={DOCS[lang as Locale]} />;
}
