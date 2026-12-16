import {
  Armchair,
  Banknote,
  BedDouble,
  CreditCard,
  HeartHandshake,
  Layers,
  QrCode,
  Sofa,
  SprayCan,
  TrendingUp,
} from "lucide-react";
import logo from "@/assets/logo.png";
import before from "@/assets/before.jpg";
import after from "@/assets/after.jpg";
import chair from "@/assets/chair.jpg";

export const ASSETS = {
  logo,
  // Sofá da sala antes da higienização (com a mancha escura no encosto)
  before,
  // O mesmo sofá, depois da higienização
  after,
  // Cadeira de jantar com metade do tecido já higienizado
  chair,
  video1: "videos/video1.mp4",
  video2: "videos/video2.mp4",
};

// As três fotos enviadas são verticais (828 x ~1470)
export const PHOTO_RATIO = "828 / 1470";

export const CONTACT = {
  name: "D&J Clean Service",
  city: "Jundiaí e região",
  phoneDisplay: "+55 11 91494-7069",
  phoneHref: "tel:+5511914947069",
  whatsapp: `https://wa.me/5511914947069?text=${encodeURIComponent(
    "Olá! Gostaria de um orçamento de higienização de estofados.",
  )}`,
  instagram: "https://instagram.com/d.jcleanservice",
  instagramHandle: "@d.jcleanservice",
};

export const NAV_LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#antes-depois", label: "Antes e depois" },
  { href: "#sobre", label: "Sobre" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#pagamento", label: "Pagamento" },
];

export const SERVICES = [
  {
    icon: Sofa,
    title: "Sofás e poltronas",
    text: "Higienização profunda que remove manchas, odores e ácaros, devolvendo o conforto do dia a dia.",
  },
  {
    icon: BedDouble,
    title: "Colchões",
    text: "Eliminação de ácaros e impurezas para noites de sono mais saudáveis para toda a família.",
  },
  {
    icon: Armchair,
    title: "Cadeiras e banquetas",
    text: "Estofados de sala de jantar e escritório revitalizados no conforto da sua casa.",
  },
  {
    icon: Layers,
    title: "Tapetes e carpetes",
    text: "Fibras limpas, cores vivas e um ambiente mais leve para circular e receber visitas.",
  },
];

export const ABOUT = [
  {
    icon: SprayCan,
    title: "Missão",
    text: "Oferecer ambientes mais limpos, saudáveis e acolhedores por meio da higienização e conservação de estofados, assegurando o bem-estar e a plena satisfação dos nossos clientes.",
  },
  {
    icon: TrendingUp,
    title: "Visão",
    text: "Ser referência em limpeza de estofados em Jundiaí, reconhecida por nosso compromisso com inovação, excelência e dedicação ao cliente.",
  },
  {
    icon: HeartHandshake,
    title: "Valores",
    text: "Prezamos pela qualidade dos nossos serviços, pela satisfação de quem nos escolhe, pela integridade em nossas ações e pela busca constante por evolução.",
  },
];

export const TESTIMONIALS = [
  {
    text: "Ficaram limpinhos e cheirosos. Obrigadaaa!",
    source: "Cliente D&J · WhatsApp",
  },
  {
    text: "Gostamos muito! Vou indicar para quem precisar.",
    source: "Cliente D&J · WhatsApp",
  },
  {
    text: "Voltei de viagem e fui ver o sofá: manchas que eu achei que nem iam sair, saíram. Ficou ótimo!",
    source: "Cliente D&J · WhatsApp",
  },
];

export const PAYMENTS = [
  {
    icon: QrCode,
    title: "Pix",
    detail: "10% de desconto no serviço",
  },
  {
    icon: CreditCard,
    title: "Cartão de crédito ou débito",
    detail: "Aceitamos as principais bandeiras",
  },
  {
    icon: Banknote,
    title: "Dinheiro em espécie",
    detail: "Pagamento na conclusão do serviço",
  },
];

export const VIDEOS = [
  { src: ASSETS.video1, label: "Higienização de estofado" },
  { src: ASSETS.video2, label: "Resultado depois da limpeza" },
];
