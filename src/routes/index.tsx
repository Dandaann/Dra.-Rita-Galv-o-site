import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Mic,
  PlayCircle,
  Tv,
  Users,
} from "lucide-react";
import { useState } from "react";
import { AreaIcon } from "@/components/AreaIcon";
import { AfroGeometricDivider, AfroWatermark, RGEmblem } from "@/components/BrandMotifs";
import { FaqSection } from "@/components/FaqSection";
import { SiteLayout } from "@/components/SiteLayout";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { areas } from "@/lib/areas";
import {
  credentials,
  education,
  faqItems,
  getWhatsAppUrl,
  mediaHighlights,
  siteConfig,
} from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: `${siteConfig.shortLawyerName} — Advogada em Belo Horizonte | ${siteConfig.brand}`,
      },
      {
        name: "description",
        content:
          "Dra. Rita de Cássia Pereira Galvão (OAB/MG 184.815). Direito de Família BH, Direito da Mulher, Advocacia Feminista MG, Direitos Humanos, Igualdade Racial, ECA e Educação Jurídica.",
      },
      {
        property: "og:title",
        content: `${siteConfig.shortLawyerName} — ${siteConfig.brand}`,
      },
      {
        property: "og:description",
        content:
          "Defesa estratégica dos seus direitos com clareza, firmeza e compromisso humano. Atendimento em Belo Horizonte e on-line.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function PortraitFrame() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const showPhoto = Boolean(siteConfig.portraitUrl) && !photoFailed;

  return (
    <div className="relative mx-auto w-full max-w-sm lg:ml-auto lg:max-w-none">
      <div
        className="absolute -inset-2.5 rounded-sm border border-accent/35"
        aria-hidden="true"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-accent/50 bg-navy shadow-2xl">
        {showPhoto && siteConfig.portraitUrl ? (
          <img
            src={siteConfig.portraitUrl}
            alt={`${siteConfig.lawyerName} — ${siteConfig.brand}`}
            className="h-full w-full object-cover object-top"
            onError={() => setPhotoFailed(true)}
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-navy-soft via-navy to-[#09131E] p-8 text-white">
            <AfroWatermark className="absolute -top-16 -right-16 h-72 w-72 opacity-80" />
            <div className="relative flex items-center justify-between">
              <RGEmblem className="h-14 w-14" onDark />
              <span className="rounded-sm border border-accent/40 bg-primary/60 px-3 py-1 text-xs font-medium text-accent">
                {siteConfig.oab}
              </span>
            </div>
            <div className="relative space-y-3 border-t border-white/15 pt-6">
              <p className="font-display text-2xl leading-snug font-medium text-white">
                {siteConfig.lawyerName}
              </p>
              <p className="text-sm leading-relaxed text-white/75">
                Advogada, professora e palestrante dedicada à defesa estratégica de direitos,
                equidade racial e proteção da mulher.
              </p>
              <p className="pt-1 text-xs text-accent">
                Belo Horizonte – MG | Atendimento em todo o Brasil
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Index() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        name: `${siteConfig.lawyerName} — ${siteConfig.brand}`,
        description:
          "Advocacia especializada em Direito de Família, Direito da Mulher, Direitos Humanos, Igualdade Racial, ECA, Cível, Consumidor, Criminal e Educação Jurídica em Belo Horizonte – MG.",
        telephone: "+55-31-99412-3016",
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Bairro Padre Eustáquio",
          addressLocality: "Belo Horizonte",
          addressRegion: "MG",
          addressCountry: "BR",
        },
        openingHours: "Mo-Fr 12:00-19:00",
        areaServed: "Brasil",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <AfroWatermark className="absolute -bottom-36 -left-32 h-[30rem] w-[30rem] opacity-55" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-3 border-l-2 border-accent pl-3.5 text-sm font-medium text-accent">
              <span>{siteConfig.oab}</span>
              <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />
              <span className="text-white/85">{siteConfig.cityState}</span>
            </div>

            <h1 className="mt-6 max-w-2xl font-display text-4xl leading-[1.08] font-medium text-white sm:text-5xl lg:text-[3.5rem]">
              Defesa estratégica dos seus direitos com clareza, firmeza e compromisso humano.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              RG Assessoria &amp; Consultoria Jurídica — Advocacia especializada, consultoria e
              educação em direitos.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-[#D1AF6A]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Agendar Atendimento</span>
              </a>
              <Link
                to="/contato"
                className="inline-flex items-center justify-center rounded-sm border border-white/30 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Enviar mensagem pelo site
              </Link>
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/75 sm:flex-row sm:flex-wrap sm:gap-x-8">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                Presencial no Padre Eustáquio (BH) e on-line para todo o Brasil
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {siteConfig.hoursShort}
              </span>
            </div>
          </div>

          <PortraitFrame />
        </div>
      </section>

      <AfroGeometricDivider className="bg-background py-3 text-foreground" />

      {/* 2. SOBRE A DRA. RITA GALVÃO (AUTORIDADE E TRAJETÓRIA) */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent-deep" aria-hidden="true" />
              <span className="text-sm font-medium text-accent-deep">Sobre a advogada</span>
            </div>

            <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight font-medium text-foreground sm:text-4xl">
              Autoridade técnica unida à escuta acolhedora e à defesa dos Direitos Humanos
            </h2>

            <div className="mt-6 max-w-prose space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                A <strong className="font-semibold text-foreground">{siteConfig.lawyerName}</strong>{" "}
                ({siteConfig.oab}) é advogada, professora e palestrante. Graduada em Direito pela
                Faculdade Promove e em Ciências Sociais, construiu uma atuação que une experiência
                prática na advocacia contenciosa e consultiva ao compromisso ativo com a equidade
                racial, a educação jurídica e a defesa das mulheres.
              </p>
              <p>
                Sua comunicação traduz o Direito sem juridiquês: cada cliente compreende com clareza
                seus direitos, as provas necessárias, os prazos e os caminhos possíveis para tomar
                decisões seguras.
              </p>
            </div>

            <dl className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
              {education.map((item) => (
                <div
                  key={item.value}
                  className={item.label === "Pós-graduações" ? "sm:col-span-2" : ""}
                >
                  <dt className="text-xs font-semibold text-accent-deep">{item.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <Link
                to="/sobre"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-primary-soft"
              >
                <span>Conhecer trajetória completa</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-sm bg-navy p-8 text-navy-foreground sm:p-10">
            <AfroWatermark className="absolute -right-24 -bottom-24 h-72 w-72 opacity-50" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Destaque institucional</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-medium text-white">
                Atuação reconhecida na OAB/MG e na rede de proteção
              </h3>

              <ul className="mt-7 space-y-6">
                {credentials.map((cred) => (
                  <li key={cred.title} className="border-l-2 border-accent pl-4">
                    <p className="text-xs font-semibold text-accent">{cred.role}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/90">{cred.title}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. ÁREAS DE ATUAÇÃO (6 CARDS INTERATIVOS) */}
      <section className="border-y border-border bg-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-accent-deep" aria-hidden="true" />
                <span className="text-sm font-medium text-accent-deep">Áreas de atuação</span>
              </div>
              <h2 className="mt-3 max-w-2xl font-display text-3xl leading-tight font-medium text-foreground sm:text-4xl">
                Orientação jurídica especializada para cada momento
              </h2>
            </div>
            <Link
              to="/areas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-primary-soft"
            >
              <span>Ver todas as áreas</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {areas.map((area) => (
              <Link
                key={area.slug}
                to="/areas/$slug"
                params={{ slug: area.slug }}
                className="group flex flex-col justify-between rounded-sm border border-border border-t-2 border-t-primary/20 bg-background p-7 transition-colors hover:border-t-accent-deep hover:bg-background"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-primary/8 text-primary transition-colors group-hover:bg-primary group-hover:text-accent">
                    <AreaIcon name={area.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl leading-snug font-medium text-foreground group-hover:text-primary">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {area.summary}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-border pt-4">
                    {area.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-foreground/80"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-accent-deep"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  <span>Entender como atuamos</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. NA MÍDIA E EVENTOS (PROVA SOCIAL) */}
      <section id="na-midia" className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
        <AfroWatermark className="absolute -top-28 -right-28 h-96 w-96 opacity-45" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                <span className="text-sm font-medium text-accent">Na mídia e eventos</span>
              </div>
              <h2 className="mt-3 max-w-2xl font-display text-3xl leading-tight font-medium text-white sm:text-4xl">
                Voz ativa na imprensa, na OAB e na educação jurídica
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/75">
              Participações em entrevistas de televisão e rádio, conferências institucionais e
              projetos educativos levando o Direito para além dos tribunais.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mediaHighlights.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-sm border border-white/12 bg-navy-soft/80 p-7 transition-colors hover:border-accent/60 hover:bg-navy-soft"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-accent">{item.outlet}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-sm bg-white/8 px-2.5 py-1 text-xs text-white/80">
                      {item.kind === "tv" && <Tv className="h-3.5 w-3.5 text-accent" aria-hidden="true" />}
                      {item.kind === "video" && (
                        <PlayCircle className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      )}
                      {item.kind === "community" && (
                        <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      )}
                      {item.kind === "mic" && (
                        <Mic className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      )}
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl leading-snug font-medium text-white group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{item.description}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                  <span>{item.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-sm border border-accent/35 bg-primary/45 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <h3 className="font-display text-xl font-medium text-white">
                Convite para palestras, cursos ou entrevistas?
              </h3>
              <p className="mt-1 text-sm text-white/80">
                Educação Antirracista, Lei 10.639/03, Direitos das Mulheres, ECA e Prática Jurídica.
              </p>
            </div>
            <a
              href={getWhatsAppUrl(
                "Olá, Dra. Rita Galvão! Gostaria de solicitar uma proposta para palestra, treinamento ou participação em evento.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-[#D1AF6A]"
            >
              <span>Solicitar proposta</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. COMO FUNCIONA O ATENDIMENTO (SEQUÊNCIA REAL 1-2-3) */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent-deep" aria-hidden="true" />
              <span className="text-sm font-medium text-accent-deep">Como funciona</span>
            </div>
            <h2 className="mt-3 font-display text-3xl leading-tight font-medium text-foreground sm:text-4xl">
              Atendimento organizado, sigiloso e transparente
            </h2>
          </div>

          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Agendamento prévio",
                text: "Você entra em contato pelo WhatsApp ou pelo formulário do site. Combinamos o melhor horário entre segunda e sexta, das 12h às 19h.",
              },
              {
                step: "2",
                title: "Consulta e diagnóstico claro",
                text: "Presencial no Padre Eustáquio (BH) ou por videochamada. Analisamos fatos e documentos e explicamos seus direitos sem juridiquês.",
              },
              {
                step: "3",
                title: "Estratégia e acompanhamento",
                text: "Definimos os próximos passos com transparência sobre prazos e honorários (Tabela OAB/MG). Ao contratar, o valor da consulta é abatido dos honorários finais.",
              },
            ].map((item) => (
              <li key={item.step} className="border-t-2 border-accent pt-6">
                <span className="font-display text-3xl font-medium text-primary">{item.step}.</span>
                <h3 className="mt-2 font-display text-xl font-medium text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. FAQ INTERATIVO (7 PERGUNTAS DO BRIEFING) */}
      <FaqSection />

      {/* 7. FAIXA FINAL DE CONVERSÃO */}
      <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground">
        <AfroWatermark className="absolute -bottom-28 -right-24 h-80 w-80 opacity-50" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight font-medium text-white sm:text-4xl">
              Precisa de orientação jurídica segura para o seu caso?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              Atendimento mediante agendamento de segunda a sexta, das 12h às 19h, presencial em
              Belo Horizonte ou on-line para todo o Brasil.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-[#D1AF6A]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Agendar pelo WhatsApp</span>
            </a>
            <Link
              to="/contato"
              className="inline-flex items-center justify-center rounded-sm border border-white/30 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Preencher formulário
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
