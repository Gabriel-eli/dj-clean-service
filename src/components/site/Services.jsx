import { SERVICES } from "@/lib/siteContent";
import Reveal from "@/components/site/Reveal";
import TiltCard from "@/components/site/TiltCard";

export default function Services() {
  return (
    <section id="servicos" className="scroll-mt-20 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Serviços
          </p>
          <h2 className="mt-3 font-brand text-3xl font-extrabold tracking-tight text-brand-deep md:text-4xl">
            Cuidamos de cada estofado da casa
          </h2>
          <p className="mt-4 text-muted-foreground">
            Higienização e conservação com produtos adequados para cada tipo de
            tecido, feitas na sua casa.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.08}>
              <TiltCard className="h-full">
                <article className="group h-full rounded-2xl border border-border/70 bg-card p-6 transition-colors duration-300 hover:border-brand/30 hover:shadow-xl">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <service.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-brand text-lg font-bold text-brand-deep">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.text}
                  </p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
