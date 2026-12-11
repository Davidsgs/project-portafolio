export type Locale = 'es' | 'en';

export interface Dictionary {
  nav: {
    services: string;
    portfolio: string;
    about: string;
    contact: string;
    start: string;
  };
  hero: {
    eyebrow: string;
    left: string;
    right: string;
    cta1: string;
    cta2: string;
  };
  services: {
    label: string;
    title: string;
    body: string;
    groups: {
      label: string;
      title: string;
      color: string;
      items: { icon: string; color: string; title: string; desc: string }[];
    }[];
  };
  urgency: {
    lead: string;
    title: string;
    titleWords: string[];
    // reason: index into titleWords, shown as "Lo perdiste por …" under the step
    steps: { time: string; title: string; desc: string; reason?: number }[];
    reasonLabel: string;
    breakTitle: string;
    breakDesc: string;
    cta: string;
    phone: {
      query: string;
      site: string;
      contactUrl: string;
      rivalUrl: string;
      sheetName: string;
      resultTitle: string;
      resultDesc: string;
      ad: string;
      chatName: string;
      chatMsg: string;
      autoReply: string;
      lastSeen: string;
      noReply: string;
      notifApp: string;
      notifTitle: string;
      notifBody: string;
      tomorrow: string;
    };
  };
  portfolio: {
    label: string;
    title: string;
    marqueeWords: string[];
    carousel: { name: string; label: string; slide: string; of: string; prev: string; next: string; goTo: string; status: string; newTab: string; soon: string };
    items: {
      title: string;
      cat: string;
      desc: string;
      link?: string;
      img: string;
      placeholder?: boolean;
    }[];
  };
  about: {
    label: string;
    title1: string;
    title2: string;
    p1: string;
    p2: string;
    stat3: string;
    processLabel: string;
    steps: { title: string; desc: string }[];
  };
  contact: {
    label: string;
    title: string;
    desc: string;
    location: string;
    name: string;
    email: string;
    message: string;
    placeholder: string;
    send: string;
    sending: string;
    sent: string;
    left: string;
    errName: string;
    errEmail: string;
    errMessage: string;
    namePh: string;
    emailPh: string;
    consent: string;
    consentLink: string;
    privacyHref: string;
    badge1: string;
    badge2: string;
  };
  footer: {
    tagline: string;
    description: string;
    contactTitle: string;
    linksTitle: string;
    copy: string;
    links: { label: string; hash: string }[];
    remote: string;
    legal: { label: string; href: string }[];
  };
  team: {
    label: string;
    title: string;
    body: string;
    members: {
      name: string;
      role: string;
      bio: string;
      avatar: string;
      color: string;
      links: Record<string, string>;
    }[];
  };
}
