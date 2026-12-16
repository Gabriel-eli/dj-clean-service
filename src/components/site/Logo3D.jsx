import { useEffect, useRef } from "react";
import { Image } from "@/components/ui/image";
import { ASSETS } from "@/lib/siteContent";
import { cn } from "@/lib/utils";

/**
 * Logo em 3D: gira sozinha, acompanha o ponteiro do mouse e pode ser
 * arrastada para girar (com inércia). Clique e use as setas do teclado também.
 */
export default function Logo3D({ className }) {
  const innerRef = useRef(null);
  const state = useRef({ x: -10, y: 0, vy: 0, dragging: false, lastX: 0, lastY: 0 });

  useEffect(() => {
    let frame = 0;
    let prev = performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function loop(now) {
      const dt = Math.min(now - prev, 48);
      prev = now;
      const s = state.current;

      if (!s.dragging) {
        s.vy *= 0.94;
        s.y += s.vy + (reduced ? 0 : dt * 0.012);
        s.x += (-10 - s.x) * 0.04;
      }

      const el = innerRef.current;
      if (el) {
        el.style.transform = `rotateX(${s.x.toFixed(2)}deg) rotateY(${s.y.toFixed(2)}deg)`;
      }
      frame = requestAnimationFrame(loop);
    }

    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  function handlePointerDown(event) {
    const s = state.current;
    s.dragging = true;
    s.lastX = event.clientX;
    s.lastY = event.clientY;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function handlePointerMove(event) {
    const s = state.current;

    if (s.dragging) {
      const dx = event.clientX - s.lastX;
      const dy = event.clientY - s.lastY;
      s.lastX = event.clientX;
      s.lastY = event.clientY;
      s.y += dx * 0.7;
      s.x = Math.max(-40, Math.min(40, s.x - dy * 0.5));
      s.vy = dx * 0.25;
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    s.x = -10 - py * 18;
    s.vy = px * 1.6;
  }

  function handlePointerUp() {
    state.current.dragging = false;
  }

  function handleKeyDown(event) {
    const s = state.current;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      s.y -= 18;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      s.y += 18;
    }
  }

  return (
    <div
      className={cn("select-none touch-none", className)}
      role="img"
      aria-label="Logo D&J Clean Service em 3D. Arraste para girar."
      title="Arraste para girar"
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onKeyDown={handleKeyDown}
    >
      <div className="[perspective:800px]">
        <div
          ref={innerRef}
          className="relative aspect-square w-full cursor-grab [transform-style:preserve-3d] will-change-transform active:cursor-grabbing"
        >
          <div className="absolute inset-0 overflow-hidden rounded-[28%] bg-white p-2 shadow-2xl ring-2 ring-white/40 [backface-visibility:hidden]">
            <Image
              src={ASSETS.logo}
              alt=""
              draggable={false}
              className="h-full w-full rounded-[22%] object-contain"
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center rounded-[28%] bg-brand-deep shadow-2xl ring-2 ring-white/40 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <span className="font-brand text-lg font-extrabold tracking-tight text-white">
              D&amp;J
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
