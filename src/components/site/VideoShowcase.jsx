import { VIDEOS } from "@/lib/siteContent";
import Reveal from "@/components/site/Reveal";
import VideoCard from "@/components/site/VideoCard";

export default function VideoShowcase() {
  return (
    <section className="bg-brand-soft py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Nosso trabalho
          </p>
          <h2 className="mt-3 font-brand text-3xl font-extrabold tracking-tight text-brand-deep md:text-4xl">
            Veja a higienização de perto
          </h2>
          <p className="mt-4 text-muted-foreground">
            Registros reais de atendimentos: cada etapa feita com cuidado, do
            primeiro jato à secagem.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {VIDEOS.map((video, index) => (
            <Reveal key={video.src} delay={index * 0.1}>
              <VideoCard video={video} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
