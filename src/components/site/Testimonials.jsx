import { MessageCircle, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/siteContent";
import Reveal from "@/components/site/Reveal";
import TiltCard from "@/components/site/TiltCard";

export default function Testimonials() {
  return (
    <section id="depoimentos" className="scroll-mt-20 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Depoimentos
          </p>
          <h2 className="mt-3 font-brand text-3xl font-extrabold tracking-tight text-brand-deep md:text-4xl">
            O que os clientes dizem
          </h2>
          <p className="mt-4 text-muted-foreground">
            Mensagens recebidas no WhatsApp depois de cada atendimento.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.text} delay={index * 0.08}>
              <TiltCard className="h-full">
                <figure className="flex h-full flex-col rounded-2xl border border-border/70 bg-card p-6">
                  <Quote className="h-6 w-6 text-brand-tint" />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground">
                    “{item.text}”
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-2 border-t border-border/60 pt-4 text-xs text-muted-foreground">
                    <MessageCircle className="h-3.5 w-3.5" />
                    {item.source}
                  </figcaption>
                </figure>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
