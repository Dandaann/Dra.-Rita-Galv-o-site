import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, SiteLayout } from "@/components/SiteLayout";
import { areas } from "@/lib/areas";

export const Route = createFileRoute("/areas/")({
  head: () => ({
    meta: [
      { title: "Áreas de atuação — Dra. Rita Galvão" },
      { name: "description", content: "Família e Sucessões, Trabalhista e Previdenciário: conheça cada área." },
      { property: "og:title", content: "Áreas de atuação — Dra. Rita Galvão" },
      { property: "og:description", content: "Família e Sucessões, Trabalhista e Previdenciário." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Areas,
});

function Areas() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Informativos" title="Áreas de atuação">Guias rápidos para entender seus direitos em cada área.</PageHeader>
      <section className="mx-auto max-w-6xl divide-y divide-border px-6 py-8">
        {areas.map((a) => (
          <Link key={a.slug} to="/areas/$slug" params={{ slug: a.slug }} className="grid gap-2 py-10 transition-colors hover:text-accent sm:grid-cols-[1fr_2fr_auto] sm:items-center">
            <h2 className="font-display text-3xl">{a.title}</h2>
            <p className="text-muted-foreground">{a.summary}</p>
            <span aria-hidden className="text-2xl">→</span>
          </Link>
        ))}
      </section>
    </SiteLayout>
  );
}
