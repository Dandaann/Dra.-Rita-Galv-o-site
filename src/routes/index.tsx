import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { areas } from "@/lib/areas";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dra. Rita Galvão — Advocacia em Família, Trabalhista e Previdenciário" },
      { name: "description", content: "Advocacia humanizada em Direito de Família e Sucessões, Trabalhista e Previdenciário. Agende sua consulta." },
      { property: "og:title", content: "Dra. Rita Galvão — Advocacia" },
      { property: "og:description", content: "Advocacia humanizada em Família, Trabalhista e Previdenciário." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Advocacia · São Paulo</p>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.05] sm:text-7xl">
            Seus direitos, defendidos com <em className="text-accent">clareza</em> e cuidado.
          </h1>
          <p className="mt-8 max-w-xl text-lg opacity-80">
            Atendimento próximo em Direito de Família e Sucessões, Trabalhista e Previdenciário.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/contato" className="rounded-sm bg-accent px-6 py-3 text-sm font-medium text-accent-foreground hover:opacity-90">Agendar consulta</Link>
            <Link to="/areas" className="rounded-sm border border-primary-foreground/30 px-6 py-3 text-sm hover:bg-primary-foreground/10">Conhecer as áreas</Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl">Áreas de atuação</h2>
        <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
          {areas.map((a, i) => (
            <Link key={a.slug} to="/areas/$slug" params={{ slug: a.slug }} className="group bg-background p-8 transition-colors hover:bg-secondary">
              <span className="font-display text-4xl text-accent">0{i + 1}</span>
              <h3 className="mt-4 font-display text-2xl">{a.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{a.summary}</p>
              <span className="mt-6 inline-block text-sm underline decoration-accent underline-offset-4">Saiba mais →</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="border-t border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:grid-cols-2">
          <h2 className="font-display text-3xl">Como funciona o atendimento</h2>
          <ol className="space-y-6">
            {["Você envia sua mensagem pelo formulário de contato.", "Agendamos uma conversa inicial para entender o caso.", "Você recebe uma orientação clara sobre caminhos, prazos e custos."].map((s, i) => (
              <li key={s} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <span className="font-display text-2xl text-accent">{i + 1}.</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </SiteLayout>
  );
}
