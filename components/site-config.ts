export const siteConfig = {
  name: "Pousada Praia do Forte",
  shortName: "Praia do Forte",
  tagline: "Refúgio à beira-mar em Cabo Frio",
  description:
    "Pousada boutique em Cabo Frio, RJ. Quartos confortáveis a poucos passos da Praia do Forte, com café da manhã artesanal e atendimento acolhedor.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://pousadapraiadofortecf.com.br",
  address: {
    street: "Rua das Ostras, 142",
    neighborhood: "Praia do Forte",
    city: "Cabo Frio",
    state: "RJ",
    zip: "28905-000",
    coords: { lat: -22.8794, lng: -42.0189 },
  },
  contact: {
    phone: "(22) 3333-4444",
    phoneRaw: "552233334444",
    whatsapp: "(22) 99999-8888",
    whatsappRaw: "5522999998888",
    whatsappMessage:
      "Olá! Gostaria de informações sobre a Pousada Praia do Forte",
    email: "contato@pousadapraiadofortecf.com.br",
  },
  social: {
    instagram: "https://instagram.com/pousadapraiadofortecf",
    facebook: "https://facebook.com/pousadapraiadofortecf",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Quartos", href: "/quartos" },
    { label: "Galeria", href: "/galeria" },
    { label: "Sobre", href: "/sobre" },
    { label: "Contato", href: "/contato" },
  ],
  secondaryNav: [
    { label: "Pacotes", href: "/pacotes" },
    { label: "Blog", href: "/blog" },
    { label: "Avaliações", href: "/avaliacoes" },
  ],
  hours: {
    checkIn: "14h",
    checkOut: "12h",
    receptionLabel: "Recepção 24 horas",
    atendimento: "Seg a Dom · 8h às 22h",
  },
};

export const allNav = [
  ...siteConfig.navigation,
  ...siteConfig.secondaryNav,
];

export const whatsappLink = `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
  siteConfig.contact.whatsappMessage
)}`;

export type SiteConfig = typeof siteConfig;
