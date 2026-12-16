import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { Image } from "@/components/ui/image";
import { ASSETS } from "@/lib/siteContent";
import Reveal from "@/components/site/Reveal";
import Parallax from "@/components/site/Parallax";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <section id="antes-depois" className="scroll-mt-20 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Resultados reais
          </p>
          <h2 className="mt-3 font-brand text-3xl font-extrabold tracking-tight text-brand-deep md:text-4xl">
            A diferença que a gente entrega
          </h2>
          <p className="mt-4 text-muted-foreground">
            Arraste a alça para comparar o sofá antes e depois da higienização.
            Manchas e sujeira profunda saem — a fibra volta a respirar.
          </p>
        </Reveal>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <Parallax distance={22}>
          <Reveal>
            <div className="mx-auto w-full max-w-[340px]">
              <div className="relative w-full touch-pan-y overflow-hidden rounded-[1.75rem] bg-brand-deep shadow-xl ring-1 ring-black/5 transition-shadow duration-500 hover:shadow-2xl">
                <Image
                  src={ASSETS.after}
                  alt="Sofá depois da higienização"
                  draggable={false}
                  className="block h-auto w-full"
                />

                <div
                  className="absolute inset-0"
                  style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
                >
                  <Image
                    src={ASSETS.before}
                    alt="Sofá antes da higienização"
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>

                <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur">
                  Antes
                </span>
                <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-deep backdrop-blur">
                  Depois
                </span>

                <div
                  className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white shadow-lg"
                  style={{ left: `${pos}%` }}
                >
                  <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-deep shadow-lg">
                    <MoveHorizontal className="h-5 w-5" />
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="100"
                  step="0.5"
                  value={pos}
                  onChange={(event) => setPos(Number(event.target.value))}
                  aria-label="Comparar o antes e o depois"
                  aria-valuetext={`${Math.round(pos)} por cento antes`}
                  className="ba-range absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Arraste a alça (ou use as setas do teclado)
              </p>
            </div>
          </Reveal>
          </Parallax>

          <Parallax distance={46}>
          <Reveal delay={0.12}>
            <div className="mx-auto w-full max-w-[340px]">
              <div className="relative w-full overflow-hidden rounded-[1.75rem] shadow-xl ring-1 ring-black/5 transition-shadow duration-500 hover:shadow-2xl">
                <Image
                  src={ASSETS.chair}
                  alt="Cadeira de jantar com metade do tecido higienizado"
                  className="block h-auto w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/95 via-brand-deep/60 to-transparent p-5 pt-12">
                  <p className="font-brand text-sm font-bold text-white">
                    Cadeira de jantar
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    No mesmo tecido: metade já higienizada, metade ainda com a
                    sujeira do dia a dia.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
          </Parallax>
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Fotos de atendimentos reais da D&amp;J Clean Service.
        </p>
      </div>
    </section>
  );
}
