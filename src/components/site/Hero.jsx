import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { Image } from "@/components/ui/image";
import { ASSETS, CONTACT } from "@/lib/siteContent";
import Logo3D from "@/components/site/Logo3D";

const CHIPS = ["Atendimento em domicílio", "Produtos seguros", "Jundiaí e região"];

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 0.61, 0.36, 1] },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative overflow-hidden bg-brand-deep text-brand-foreground"
    >
      <div className="pointer-events-none absolute -left-40 -top-24 h-[560px] w-[560px] bg-[radial-gradient(circle_at_center,hsl(var(--brand)/0.55),transparent_70%)]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[520px] w-[520px] bg-[radial-gradient(circle_at_center,hsl(var(--brand)/0.4),transparent_70%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-28 md:grid-cols-[1.05fr_1fr] md:px-6 md:pb-28 md:pt-36 lg:gap-20">
        <motion.div style={{ y: textY }}>
          <motion.span
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium"
          >
            <MapPin className="h-3.5 w-3.5" />
            {CONTACT.city}
          </motion.span>

          <motion.h1
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.08}
            className="mt-6 font-brand text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-[3.5rem] lg:text-[4rem]"
          >
            Seu estofado limpo,
            <br className="hidden sm:block" /> cheiroso e{" "}
            <span className="text-brand-tint">renovado</span>.
          </motion.h1>

          <motion.p
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.16}
            className="mt-5 max-w-lg text-base leading-relaxed text-white/75 md:text-lg"
          >
            Higienização e conservação de sofás, colchões, cadeiras e tapetes.
            Removemos manchas e odores com produtos seguros, no conforto da sua
            casa.
          </motion.p>

          <motion.div
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.24}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="shine shine-ink inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-brand-deep transition-transform hover:-translate-y-0.5"
            >
              Pedir orçamento
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#antes-depois"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Ver antes e depois
            </a>
          </motion.div>

          <motion.ul
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.32}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/65"
          >
            {CHIPS.map((chip) => (
              <li key={chip} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-brand-tint" />
                {chip}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
          style={{ y: imageY }}
          className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]"
        >
          <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-white/15">
            <Image
              src={ASSETS.after}
              alt="Sofá higienizado pela D&J Clean Service"
              className="block h-auto w-full"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-deep/90 to-transparent" />
          </div>

          <Logo3D className="absolute -bottom-10 -left-4 w-24 md:-bottom-12 md:-left-8 md:w-32" />
        </motion.div>
      </div>
    </section>
  );
}
