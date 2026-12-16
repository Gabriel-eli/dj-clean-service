import { ABOUT } from "@/lib/siteContent";
import Reveal from "@/components/site/Reveal";

export default function About() {
  return (
    <section
      id="sobre"
      className="relative scroll-mt-20 overflow-hidden bg-brand-deep py-20 text-brand-foreground md:py-28"
    >
      <div className="pointer-events-none absolute -right-32 top-0 h-[460px] w-[460px] bg-[radial-gradient(circle_at_center,hsl(var(--brand)/0.45),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-tint">
            Sobre a D&amp;J
          </p>
          <h2 className="mt-3 font-brand text-3xl font-extrabold tracking-tight md:text-4xl">
            Cuidado que se vê nos detalhes
          </h2>
          <p className="mt-4 text-white/70">
            Somos uma empresa de Jundiaí dedicada à higienização e conservação
            de estofados — do primeiro contato à entrega do resultado.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {ABOUT.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
