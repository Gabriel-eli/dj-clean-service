import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function VideoCard({ video }) {
  const ref = useRef(null);
  const dragging = useRef(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  function toggleSound() {
    const el = ref.current;
    const next = !muted;
    if (el) {
      el.muted = next;
      if (!next) {
        el.volume = 1;
        el.play().catch(() => {});
      }
    }
    setMuted(next);
  }

  function handleTimeUpdate() {
    const el = ref.current;
    if (!el || !el.duration) return;
    setProgress(el.currentTime / el.duration);
  }

  function seekTo(ratio) {
    const el = ref.current;
    if (!el || !el.duration) return;
    const clamped = Math.min(1, Math.max(0, ratio));
    el.currentTime = clamped * el.duration;
    setProgress(clamped);
  }

  function ratioFrom(event, node) {
    const rect = node.getBoundingClientRect();
    return (event.clientX - rect.left) / rect.width;
  }

  function handlePointerDown(event) {
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragging.current = true;
    seekTo(ratioFrom(event, event.currentTarget));
  }

  function handlePointerMove(event) {
    if (!dragging.current) return;
    seekTo(ratioFrom(event, event.currentTarget));
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      seekTo(progress - 0.05);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      seekTo(progress + 0.05);
    }
    if (event.key === "Home") {
      event.preventDefault();
      seekTo(0);
    }
  }

  const percent = Math.round(progress * 100);

  return (
    <figure className="group relative overflow-hidden rounded-[1.75rem] bg-brand-deep shadow-lg transition-shadow duration-500 hover:shadow-2xl hover:ring-1 hover:ring-brand/40">
      <video
        ref={ref}
        src={video.src}
        className="h-[280px] w-full object-cover sm:h-[340px] md:h-[420px]"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
      />
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pb-6 pr-16 text-sm font-medium text-white">
        {video.label}
      </figcaption>

      <div
        role="slider"
        tabIndex={0}
        aria-label={`Progresso do vídeo: ${video.label}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`${percent} por cento`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
        onKeyDown={handleKeyDown}
        className="absolute inset-x-0 bottom-0 z-20 cursor-pointer touch-none px-3 pb-1"
      >
        <div className="relative py-2">
          <div className="h-1.5 w-full rounded-full bg-white/30">
            <div
              className="h-full rounded-full bg-white transition-[width] duration-100 ease-linear"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span
            className="pointer-events-none absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 shadow transition-opacity group-hover:opacity-100"
            style={{ left: `${percent}%` }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? "Ativar som do vídeo" : "Desativar som do vídeo"}
        aria-pressed={!muted}
        className="absolute bottom-9 right-3 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/75"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </figure>
  );
}
