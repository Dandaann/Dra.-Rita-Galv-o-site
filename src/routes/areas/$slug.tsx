import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader, SiteLayout } from "@/components/SiteLayout";
import { getArea } from "@/lib/areas";

export const Route = createFileRoute("/areas/$slug")({
  loader: ({ params }) => {
    const area = getArea(params.slug);
    if (!area) throw notFound();
    return area;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Dra. Rita Galvão` },
          { name: "description", content: loaderData.summary },
          { property: "og:title", content: `${loaderData.title} — Dra. Rita Galvão` },
          { property: "og:description", content: loaderData.summary },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Área não encontrada" }, { name: "robots", content: "noindex" }],
  }),
  component: AreaPage,
  notFoundComponent: () => (
    <SiteLayout><PageHeader eyebrow="404" title="Área não encontrada"><Link to="/areas" className="underline">Ver todas as áreas</Link></PageHeader></SiteLayout>
  ),
  errorComponent: () => (
    <SiteLayout><PageHeader eyebrow="Erro" title="Não foi possível carregar esta página." /></SiteLayout>
  ),
});

function AreaPage() {
  const area = Route.useLoaderData();
  return (
    <SiteLayout>
      <PageHeader eyebrow="Área de atuação" title={area.title}>{area.intro}</PageHeader>
      <section className="mx-auto max-w-3xl px-6 py-16">
        {area.topics.map((t) => (
          <article key={t.q} className="border-b border-border py-8">
            <h2 className="font-display text-2xl">{t.q}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t.a}</p>
          </article>
        ))}
        <p className="mt-8 text-sm text-muted-foreground">Conteúdo informativo. Cada caso exige análise individual.</p>
        <Link to="/contato" className="mt-8 inline-block rounded-sm bg-primary px-6 py-3 text-sm text-primary-foreground hover:opacity-90">Falar sobre o meu caso</Link>
      </section>
    </SiteLayout>
  );
}
