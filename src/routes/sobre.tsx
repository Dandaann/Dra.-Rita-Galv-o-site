import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, BookOpen, GraduationCap, MapPin } from "lucide-react";
import { AfroGeometricDivider } from "@/components/BrandMotifs";
import { PageHeader, SiteLayout } from "@/components/SiteLayout";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { credentials, education, getWhatsAppUrl, siteConfig } from "@/lib/site";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: `Sobre — ${siteConfig.shortLawyerName} (${siteConfig.oab})` },
      {
        name: "description",
        content:
          "Conheça a trajetória da Dra. Rita de Cássia Pereira Galvão (OAB/MG 184.815): formação acadêmica, atuação na OAB/MG, Direitos Humanos, Igualdade Racial e Defesa da Mulher.",
      },
      { property: "og:title", content: `Sobre — ${siteConfig.shortLawyerName}` },
      {
        property: "og:description",
        content:
          "Advogada, professora e palestrante em Belo Horizonte – MG. Conheça a formação e os destaques institucionais.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sobre,
});

function Sobre() {
  return (
    <SiteLayout>
      <PageHeader
        label={`${siteConfig.lawyerName} — ${siteConfig.oab}`}
        title="Uma advocacia firme, acessível e comprometida com a dignidade humana."
      >
        Sólida experiência prática na advocacia contenciosa e consultiva aliada à atuação de
        destaque em Direitos Humanos, Educação Jurídica, Equidade Racial e Defesa da Mulher.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-prose space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <h2 className="font-display text-3xl font-medium text-foreground">
              Apresentação institucional
            </h2>
            <p>
              A <strong className="font-semibold text-foreground">{siteConfig.lawyerName}</strong>{" "}
              é advogada inscrita na <strong className="font-semibold text-foreground">{siteConfig.oab}</strong>,
              à frente da <strong className="font-semibold text-foreground">{siteConfig.brand}</strong>,
              com escritório localizado no bairro Padre Eustáquio, em Belo Horizonte – MG, e
              atendimento on-line para clientes em todo o Brasil.
            </p>
            <p>
              Graduada em Direito pela Faculdade Promove e em Ciências Sociais, possui uma visão
              ampla que combina técnica processual rigorosa e compreensão profunda das realidades
              sociais que atravessam cada conflito jurídico.
            </p>
            <p>
              Seu trabalho parte de um princípio claro: o Direito precisa ser compreendido por quem
              busca proteção. Por isso, o atendimento evita o juridiquês desnecessário, oferecendo
              diagnósticos transparentes, acolhimento genuíno e postura resolutiva diante do
              Judiciário e em negociações.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-sm border border-border bg-secondary p-7">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-primary">
                <GraduationCap className="h-5 w-5 text-accent-deep" aria-hidden="true" />
                <span>Formação acadêmica</span>
              </div>
              <dl className="mt-5 space-y-4">
                {education.map((item) => (
                  <div key={item.value} className="border-b border-border pb-3.5 last:border-b-0 last:pb-0">
                    <dt className="text-xs font-semibold text-accent-deep">{item.label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-foreground">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-sm bg-navy p-7 text-white">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-accent">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Atendimento presencial e digital</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                {siteConfig.location}. Consultas de {siteConfig.hours.toLowerCase()}, além de
                atendimento on-line por videochamada para todo o Brasil.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AfroGeometricDivider className="py-2 text-foreground" />

      <section className="bg-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-accent-deep">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>Destaque institucional e liderança</span>
          </div>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-medium text-foreground sm:text-4xl">
            Compromisso público com a justiça e a equidade
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {credentials.map((cred) => (
              <div
                key={cred.title}
                className="rounded-sm border border-border border-t-2 border-t-primary bg-background p-7"
              >
                <p className="text-xs font-semibold text-accent-deep">{cred.role}</p>
                <p className="mt-2 font-display text-xl leading-snug font-medium text-foreground">
                  {cred.title}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-sm bg-primary p-8 text-white sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Advogada, professora e palestrante</span>
              </div>
              <p className="mt-2 font-display text-2xl font-medium">
                Quer agendar uma consulta ou convidar a Dra. Rita para um evento?
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground hover:bg-[#D1AF6A]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Agendar atendimento</span>
              </a>
              <Link
                to="/contato"
                className="inline-flex items-center rounded-sm border border-white/30 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
              >
                Ir para contato
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
