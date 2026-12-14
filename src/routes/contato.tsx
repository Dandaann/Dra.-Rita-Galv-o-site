import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { PageHeader, SiteLayout } from "@/components/SiteLayout";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { supabase } from "@/integrations/supabase/client";
import { areas } from "@/lib/areas";
import { getWhatsAppUrl, siteConfig } from "@/lib/site";

const schema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo").max(100),
  email: z.string().trim().email("Informe um e-mail válido").max(255),
  phone: z.string().trim().max(30).optional(),
  area: z.string().max(80).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Escreva um breve resumo do seu caso ou solicitação (mínimo 10 caracteres)")
    .max(2000, "Máximo de 2000 caracteres"),
});

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: `Contato e Agendamento — ${siteConfig.shortLawyerName} (${siteConfig.oab})` },
      {
        name: "description",
        content:
          "Agende sua consulta jurídica com a Dra. Rita Galvão em Belo Horizonte (Padre Eustáquio) ou on-line pelo WhatsApp (31) 99412-3016 ou formulário.",
      },
      { property: "og:title", content: `Contato — ${siteConfig.shortLawyerName}` },
      {
        property: "og:description",
        content: "Atendimento presencial em BH e on-line para todo o Brasil. Seg a Sex, 12h às 19h.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contato,
});

const fieldClass =
  "mt-1.5 w-full rounded-sm border border-input bg-background px-4 py-3 text-sm text-foreground outline-hidden transition-colors focus:border-accent-deep focus:ring-2 focus:ring-accent/25";

function Contato() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(
      [...fd.entries()].filter(([, v]) => String(v).trim() !== "").map(([k, v]) => [k, String(v)]),
    );
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Verifique os campos preenchidos.");
      return;
    }

    setError(null);
    setStatus("sending");

    const { error: dbError } = await supabase.from("contact_submissions").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone ?? null,
      area: parsed.data.area ?? null,
      message: parsed.data.message,
    });

    if (dbError) {
      setStatus("idle");
      setError(
        "Não foi possível enviar pelo formulário neste momento. Você pode falar diretamente pelo WhatsApp ao lado.",
      );
      return;
    }

    setStatus("sent");
  }

  return (
    <SiteLayout>
      <PageHeader
        label="Contato e agendamento"
        title="Agende seu atendimento com sigilo e clareza."
      >
        Escolha o canal mais prático: fale diretamente pelo WhatsApp ou envie um breve resumo pelo
        formulário abaixo.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          {/* Canal Direto + Informações do Escritório */}
          <div className="space-y-6">
            <div className="rounded-sm bg-navy p-8 text-white">
              <p className="text-sm font-semibold text-accent">Atendimento mais rápido</p>
              <h2 className="mt-2 font-display text-2xl font-medium">Agendar pelo WhatsApp</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Para garantir exclusividade e atenção total ao seu caso, as consultas presenciais ou
                por videochamada são agendadas previamente pelo nosso WhatsApp.
              </p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-5 py-3.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-[#D1AF6A]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chamar no WhatsApp {siteConfig.phoneDisplay}</span>
              </a>
            </div>

            <div className="rounded-sm border border-border bg-secondary p-7">
              <h3 className="font-display text-xl font-medium text-foreground">
                Informações do escritório
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{siteConfig.location}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{siteConfig.hours}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{siteConfig.phoneDisplay}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                    {siteConfig.email}
                  </a>
                </li>
              </ul>

              <div className="mt-6 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
                <strong className="font-semibold text-foreground">Sobre a consulta inicial:</strong>{" "}
                em respeito à Tabela de Honorários da OAB/MG, a consulta é remunerada. Caso decida
                contratar o escritório, o valor investido é abatido dos honorários finais.
              </div>
            </div>
          </div>

          {/* Formulário Integrado ao Supabase */}
          <div className="rounded-sm border border-border bg-background p-7 sm:p-10">
            <h2 className="font-display text-2xl font-medium text-foreground sm:text-3xl">
              Envie sua mensagem
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Preencha os campos abaixo para agendar uma consulta ou solicitar proposta para
              palestras e treinamentos.
            </p>

            {status === "sent" ? (
              <div
                role="status"
                className="mt-8 rounded-sm border border-accent bg-secondary p-8"
              >
                <div className="flex items-center gap-2.5 text-primary">
                  <CheckCircle2 className="h-5 w-5 text-accent-deep" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-medium">Mensagem enviada</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Obrigada pelo contato. Recebemos suas informações com sigilo e retornaremos em
                  breve dentro do horário de atendimento ({siteConfig.hoursShort}).
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={getWhatsAppUrl(
                      "Olá, Dra. Rita Galvão! Acabei de enviar uma mensagem pelo formulário do site e gostaria de agilizar meu agendamento.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary-soft"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-accent" />
                    <span>Agilizar pelo WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="rounded-sm border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-background"
                  >
                    Enviar nova mensagem
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
                <label className="block">
                  <span className="text-sm font-medium text-foreground">Nome completo</span>
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    placeholder="Seu nome"
                    className={fieldClass}
                  />
                </label>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-sm font-medium text-foreground">E-mail</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={255}
                      placeholder="voce@exemplo.com"
                      className={fieldClass}
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm font-medium text-foreground">
                      WhatsApp / Telefone (opcional)
                    </span>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      placeholder="(31) 99999-9999"
                      className={fieldClass}
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-sm font-medium text-foreground">Assunto / Área</span>
                  <select name="area" className={fieldClass} defaultValue="">
                    <option value="">Não sei informar / Outro assunto</option>
                    {areas.map((area) => (
                      <option key={area.slug} value={area.title}>
                        {area.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-foreground">Mensagem</span>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    maxLength={2000}
                    placeholder="Conte brevemente a sua necessidade ou informe data, local e tema para palestras."
                    className={fieldClass}
                  />
                </label>

                {error && (
                  <p role="alert" className="rounded-sm bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {error}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-soft disabled:opacity-60"
                  >
                    {status === "sending" ? "Enviando mensagem..." : "Enviar mensagem"}
                  </button>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    Seus dados são utilizados exclusivamente para retorno do contato solicitado, sob
                    sigilo profissional e em conformidade com a LGPD.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
