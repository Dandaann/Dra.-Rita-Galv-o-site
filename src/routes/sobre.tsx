import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre — Dra. Rita Galvão" },
      { name: "description", content: "Conheça a trajetória e a forma de trabalho da Dra. Rita Galvão." },
      { property: "og:title", content: "Sobre — Dra. Rita Galvão" },
      { property: "og:description", content: "Trajetória e forma de trabalho da Dra. Rita Galvão." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sobre,
});

function Sobre() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Sobre" title="Uma advocacia que escuta antes de agir.">
        Cada caso é uma história. O trabalho começa entendendo a sua.
      </PageHeader>
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-[2fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed">
          <p>A Dra. Rita Galvão é advogada inscrita na OAB/SP, com atuação dedicada ao Direito de Família e Sucessões, Trabalhista e Previdenciário.</p>
          <p>Seu trabalho combina rigor técnico e linguagem acessível: você entende cada etapa do processo, os riscos envolvidos e as alternativas disponíveis, incluindo soluções por acordo sempre que forem a melhor saída.</p>
          <p>O atendimento é presencial em São Paulo ou on-line, para clientes de todo o Brasil.</p>
        </div>
        <dl className="space-y-6 border-l border-accent pl-6">
          {[["Formação", "Direito — Universidade de São Paulo"], ["Especialização", "Direito de Família e Previdenciário"], ["Atendimento", "Presencial e on-line"]].map(([k, v]) => (
            <div key={k}><dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt><dd className="mt-1 font-display text-xl">{v}</dd></div>
          ))}
        </dl>
      </section>
    </SiteLayout>
  );
}
