import { PAYMENTS } from "@/lib/siteContent";
import Reveal from "@/components/site/Reveal";
import TiltCard from "@/components/site/TiltCard";

export default function Payment() {
  return (
    <section id="pagamento" className="scroll-mt-20 bg-brand-soft py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="overflow-hidden rounded-[2rem] bg-brand-deep px-6 py-12 text-brand-foreground md:px-12 md:py-16">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-tint">
              Pagamento
            </p>
            <h2 className="mt-3 font-brand text-3xl font-extrabold tracking-tight md:text-4xl">
              Formas de pagamento
            </h2>
            <p className="mt-4 text-white/70">
              Escolha o jeito mais prático para você — e ganhe desconto pagando
              no Pix.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {PAYMENTS.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <TiltCard className="h-full">
                  <div className="h-full rounded-2xl border border-white/15 bg-white/10 p-5">
                    <item.icon className="h-7 w-7 text-brand-tint" />
                    <h3 className="mt-4 font-brand text-base font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/65">{item.detail}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
