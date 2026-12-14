import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { AreaIcon } from "@/components/AreaIcon";
import { PageHeader, SiteLayout } from "@/components/SiteLayout";
import { areas } from "@/lib/areas";
import { siteConfig } from "@/lib/site";

export const Route = createFileRoute("/areas/")({
  head: () => ({
    meta: [
      { title: `Áreas de atuação — ${siteConfig.shortLawyerName} (${siteConfig.oab})` },
      {
        name: "description",
        content:
          "Conheça todas as áreas de atuação da RG Assessoria & Consultoria Jurídica em Belo Horizonte e on-line: Família, Mulher, Direitos Humanos, Igualdade Racial, ECA, Cível, Consumidor, Criminal e Educação Jurídica.",
      },
      { property: "og:title", content: `Áreas de atuação — ${siteConfig.shortLawyerName}` },
      {
        property: "og:description",
        content: "Advocacia especializada, consultoria e educação em direitos sem juridiquês.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Areas,
});

function Areas() {
  return (
    <SiteLayout>
      <PageHeader
        label="Atuação jurídica e educação em direitos"
        title="Áreas de atuação"
      >
        Explicamos cada frente de trabalho em linguagem direta para que você entenda seus direitos
        com clareza e segurança.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {areas.map((area) => (
            <Link
              key={area.slug}
              to="/areas/$slug"
              params={{ slug: area.slug }}
              className="group flex flex-col justify-between rounded-sm border border-border border-l-4 border-l-primary bg-background p-8 transition-colors hover:border-l-accent-deep hover:bg-secondary/50"
            >
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-primary/8 text-primary transition-colors group-hover:bg-primary group-hover:text-accent">
                  <AreaIcon name={area.icon} className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-medium text-foreground group-hover:text-primary sm:text-3xl">
                  {area.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {area.summary}
                </p>
                <ul className="mt-5 space-y-2">
                  {area.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-foreground/85">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-accent-deep"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                <span>Ler orientações desta área</span>
                <ChevronRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
