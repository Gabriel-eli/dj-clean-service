import { Sparkles } from "lucide-react";

const ITEMS = [
  "Sofás e poltronas",
  "Colchões",
  "Cadeiras e banquetas",
  "Tapetes e carpetes",
  "Atendimento em domicílio",
  "Jundiaí e região",
];

function Row({ hidden }) {
  return (
    <ul
      className="flex shrink-0 items-center pr-8"
      aria-hidden={hidden ? "true" : undefined}
    >
      {ITEMS.map((item) => (
        <li
          key={item}
          className="flex items-center gap-8 whitespace-nowrap pr-8 text-xs font-semibold uppercase tracking-[0.22em] text-white/80"
        >
          {item}
          <Sparkles className="h-3.5 w-3.5 text-brand-tint" />
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-white/10 bg-brand-deep py-4">
      <div className="site-marquee">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
