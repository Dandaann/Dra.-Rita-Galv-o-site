import { Link } from "@tanstack/react-router";
import { Clock, Instagram, Mail, MapPin, Menu, Phone, X, Youtube } from "lucide-react";
import { useState, type ReactNode } from "react";
import { AfroWatermark, RGEmblem } from "@/components/BrandMotifs";
import { WhatsAppFloat, WhatsAppIcon } from "@/components/WhatsAppFloat";
import { getWhatsAppUrl, siteConfig } from "@/lib/site";

const navItems = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/areas", label: "Áreas de atuação" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
          >
            <RGEmblem className="h-11 w-11 shrink-0" />
            <div className="leading-tight">
              <span className="block font-display text-lg font-medium text-navy sm:text-xl">
                {siteConfig.shortLawyerName}
              </span>
              <span className="block text-xs font-medium text-muted-foreground">
                RG Assessoria &amp; Consultoria Jurídica
              </span>
            </div>
          </Link>

          <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                activeProps={{
                  className:
                    "text-sm font-semibold text-primary underline decoration-accent decoration-2 underline-offset-8",
                }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-soft"
            >
              <WhatsAppIcon className="h-4 w-4 text-accent" />
              <span>Agendar atendimento</span>
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-secondary md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-border bg-background px-6 py-5 md:hidden">
            <nav aria-label="Navegação mobile" className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  activeOptions={{ exact: item.to === "/" }}
                  className="py-2 text-base font-medium text-foreground"
                  activeProps={{ className: "py-2 text-base font-semibold text-primary" }}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
              >
                <WhatsAppIcon className="h-4 w-4 text-accent" />
                <span>Agendar atendimento pelo WhatsApp</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="relative overflow-hidden bg-navy text-navy-foreground">
        <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 sm:py-16">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3.5">
                <RGEmblem className="h-12 w-12 shrink-0" onDark />
                <div>
                  <p className="font-display text-xl font-medium text-white">
                    {siteConfig.lawyerName}
                  </p>
                  <p className="text-sm text-accent">{siteConfig.oab}</p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
                {siteConfig.brand}. Advocacia especializada, consultoria e educação em direitos com
                atendimento presencial em Belo Horizonte e on-line para todo o Brasil.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Dra. Rita Galvão"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/80 transition-colors hover:border-accent hover:text-accent"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube da Dra. Rita Galvão"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/80 transition-colors hover:border-accent hover:text-accent"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div>
              <h2 className="font-display text-lg font-medium text-white">Atendimento</h2>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{siteConfig.location}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{siteConfig.hours}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    {siteConfig.phoneDisplay} (WhatsApp)
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="transition-colors hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-lg font-medium text-white">Navegação</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition-colors hover:text-accent">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/" hash="na-midia" className="transition-colors hover:text-accent">
                    Na mídia e eventos
                  </Link>
                </li>
                <li>
                  <Link to="/" hash="faq" className="transition-colors hover:text-accent">
                    Perguntas frequentes
                  </Link>
                </li>
                <li>
                  <a
                    href={siteConfig.social.confraria}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    Confraria das Juristas Negras
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8 text-xs leading-relaxed text-white/60">
            <p>
              <strong className="font-medium text-white/85">Aviso legal (Provimento 205/2021 da OAB):</strong>{" "}
              Este site possui caráter estritamente informativo e institucional, em conformidade com
              o Código de Ética e Disciplina da Ordem dos Advogados do Brasil. As informações aqui
              publicadas não constituem consulta jurídica individualizada nem garantia de resultado.
            </p>
            <p className="mt-3">
              © {new Date().getFullYear()} {siteConfig.lawyerName} — {siteConfig.oab}. Todos os
              direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}

export function PageHeader({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <AfroWatermark className="absolute -top-24 -right-24 h-80 w-80 opacity-60 sm:h-96 sm:w-96" />
      <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          <span className="text-sm font-medium text-accent">{label}</span>
        </div>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-medium text-white sm:text-5xl">
          {title}
        </h1>
        {children && (
          <div className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
