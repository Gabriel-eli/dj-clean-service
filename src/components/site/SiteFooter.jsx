import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { Image } from "@/components/ui/image";
import { ASSETS, CONTACT } from "@/lib/siteContent";

export default function SiteFooter() {
  return (
    <footer className="bg-brand-deep py-12 text-brand-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 md:flex-row md:items-start md:justify-between md:px-6">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <Image
              src={ASSETS.logo}
              alt="Logo D&J Clean Service"
              className="h-11 w-11 rounded-full object-cover ring-1 ring-white/20"
            />
            <div>
              <p className="font-brand text-base font-extrabold leading-none">
                D&amp;J Clean Service
              </p>
              <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/60">
                Higienização de estofados
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Higienização e conservação de estofados com produtos seguros, em
            Jundiaí e região.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-white/75 transition-colors hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            {CONTACT.phoneDisplay}
          </a>
          <a
            href={CONTACT.phoneHref}
            className="flex items-center gap-2 text-white/75 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4" />
            Ligar agora
          </a>
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-white/75 transition-colors hover:text-white"
          >
            <Instagram className="h-4 w-4" />
            {CONTACT.instagramHandle}
          </a>
          <span className="flex items-center gap-2 text-white/60">
            <MapPin className="h-4 w-4" />
            {CONTACT.city}
          </span>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-xs text-white/45 md:px-6">
        © {new Date().getFullYear()} D&amp;J Clean Service. Todos os direitos
        reservados.
      </div>
    </footer>
  );
}
