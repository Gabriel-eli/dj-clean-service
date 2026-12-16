import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { ASSETS, CONTACT, NAV_LINKS } from "@/lib/siteContent";
import { cn } from "@/lib/utils";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-border/60 bg-background/95 backdrop-blur"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <Image
            src={ASSETS.logo}
            alt="Logo D&J Clean Service"
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-border md:h-11 md:w-11"
          />
          <span className="leading-none">
            <span
              className={cn(
                "block font-brand text-sm font-extrabold tracking-tight md:text-base",
                scrolled || open ? "text-brand-deep" : "text-white",
              )}
            >
              D&amp;J
            </span>
            <span
              className={cn(
                "mt-1 block text-[10px] font-semibold uppercase tracking-[0.24em]",
                scrolled || open ? "text-muted-foreground" : "text-white/70",
              )}
            >
              Clean Service
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "nav-link text-sm font-medium transition-colors",
                scrolled
                  ? "text-muted-foreground hover:text-brand-deep"
                  : "text-white/80 hover:text-white",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="shine hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand-deep md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            Orçamento
          </a>
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden",
              scrolled || open
                ? "border-border text-brand-deep"
                : "border-white/30 text-white",
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border/60 bg-background px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/50 py-3 text-sm font-medium text-foreground last:border-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground"
          >
            <MessageCircle className="h-4 w-4" />
            Pedir orçamento no WhatsApp
          </a>
        </div>
      ) : null}
    </header>
  );
}
