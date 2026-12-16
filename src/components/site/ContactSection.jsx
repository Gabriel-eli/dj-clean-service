import { Instagram, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "@/lib/siteContent";
import Reveal from "@/components/site/Reveal";

export default function ContactSection() {
  return (
    <section id="contato" className="scroll-mt-20 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Fale com a gente
          </p>
          <h2 className="mt-3 font-brand text-3xl font-extrabold tracking-tight text-brand-deep md:text-4xl">
            Pronto para renovar seu estofado?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Chame no WhatsApp e receba um orçamento sem compromisso. Atendemos{" "}
            {CONTACT.city}.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="shine inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-7 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand-deep sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Pedir orçamento no WhatsApp
            </a>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border px-7 text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-soft sm:w-auto"
            >
              <Phone className="h-4 w-4" />
              {CONTACT.phoneDisplay}
            </a>
          </div>

          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-brand-deep"
          >
            <Instagram className="h-4 w-4" />
            {CONTACT.instagramHandle}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
