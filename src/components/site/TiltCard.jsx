import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Inclina o conteúdo em 3D seguindo a posição do ponteiro do mouse e
 * acende um brilho suave na área onde o cursor está.
 */
export default function TiltCard({ children, className, max = 9 }) {
  const ref = useRef(null);

  function handleMove(event) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(
      px * max
    ).toFixed(2)}deg) translateY(-4px)`;
    el.style.setProperty("--mx", `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${((py + 0.5) * 100).toFixed(1)}%`);
  }

  function reset() {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={cn("tilt-follow", className)}
    >
      {children}
      <span className="tilt-glow" aria-hidden="true" />
    </div>
  );
}
