import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { AreaIcon } from "@/components/AreaIcon";
import { PageHeader, SiteLayout } from "@/components/SiteLayout";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { areas, getArea } from "@/lib/areas";
import { getWhatsAppUrl, siteConfig } from "@/lib/site";

export const Route = createFileRoute("/areas/$slug")({
  loader: ({ params }) => {
    const area = getArea(params.slug);
    if (!area) throw notFound();
    return area;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — ${siteConfig.shortLawyerName} (${siteConfig.oab})` },
          { name: "description", content: loaderData.summary },
          { property: "og:title", content: `${loaderData.title} — ${siteConfig.shortLawyerName}` },
          { property: "og:description", content: loaderData.summary },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Área não encontrada" }, { name: "robots", content: "noindex" }],
  }),
  component: AreaPage,
  notFoundComponent: () => (
    <SiteLayout>
      <PageHeader label="Erro 404" title="Área de atuação não encontrada">
        <Link to="/areas" className="underline decoration-accent underline-offset-4">
          Ver todas as áreas de atuação
        </Link>
      </PageHeader>
    </SiteLayout>
  ),
  errorComponent: () => (
    <SiteLayout>
      <PageHeader label="Instabilidade" title="Não foi possível carregar esta página." />
    </SiteLayout>
  ),
});

function AreaPage() {
  const area = Route.useLoaderData();
  const otherAreas = areas.filter((a) => a.slug !== area.slug);

  return (
    <SiteLayout>
      <PageHeader label="Área de atuação" title={area.title}>
        {area.intro}
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Link
          to="/areas"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar para todas as áreas</span>
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          <div>
            <div className="divide-y divide-border border-y border-border">
              {area.topics.map((topic) => (
                <article key={topic.q} className="py-7">
                  <h2 className="font-display text-2xl font-medium text-foreground">{topic.q}</h2>
                  <p className="mt-3 max-w-prose text-base leading-relaxed text-muted-foreground">
                    {topic.a}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              Conteúdo meramente informativo (Provimento 205/2021 da OAB). Cada situação possui
              particularidades e exige análise individualizada em consulta jurídica.
            </p>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-sm bg-navy p-7 text-white">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-white/10 text-accent">
                <AreaIcon name={area.icon} className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-medium">
                Precisa de orientação nesta área?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Agende uma consulta presencial no Padre Eustáquio (BH) ou por videochamada para
                analisarmos o seu caso com sigilo e clareza.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={getWhatsAppUrl(
                    `Olá, Dra. Rita Galvão! Gostaria de agendar um atendimento sobre ${area.title}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-[#D1AF6A]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Agendar pelo WhatsApp</span>
                </a>
                <Link
                  to="/contato"
                  className="inline-flex items-center justify-center rounded-sm border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Enviar mensagem pelo formulário
                </Link>
              </div>
            </div>

            <div className="rounded-sm border border-border bg-secondary p-6">
              <h3 className="font-display text-lg font-medium text-foreground">
                Outras áreas de atuação
              </h3>
              <ul className="mt-4 space-y-2.5">
                {otherAreas.map((other) => (
                  <li key={other.slug}>
                    <Link
                      to="/areas/$slug"
                      params={{ slug: other.slug }}
                      className="flex items-center justify-between gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      <span>{other.title}</span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-accent-deep" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
