import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { PageHeader, SiteLayout } from "@/components/SiteLayout";
import { supabase } from "@/integrations/supabase/client";
import { areas } from "@/lib/areas";

const schema = z.object({
  name: z.string().trim().min(1, "Informe seu nome").max(100),
  email: z.string().trim().email("E-mail inválido").max(255),
  phone: z.string().trim().max(30).optional(),
  area: z.string().max(60).optional(),
  message: z.string().trim().min(1, "Escreva sua mensagem").max(2000, "Máximo de 2000 caracteres"),
});

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Dra. Rita Galvão" },
      { name: "description", content: "Envie sua mensagem e agende uma consulta com a Dra. Rita Galvão." },
      { property: "og:title", content: "Contato — Dra. Rita Galvão" },
      { property: "og:description", content: "Agende uma consulta." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contato,
});

const field = "w-full rounded-sm border border-input bg-background px-4 py-3 outline-hidden focus:border-accent";

function Contato() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries([...fd.entries()].filter(([, v]) => v !== "").map(([k, v]) => [k, String(v)]));
    const parsed = schema.safeParse(raw);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Verifique os campos"); return; }
    setError(null); setStatus("sending");
    const { error: dbError } = await supabase.from("contact_submissions").insert({
      name: parsed.data.name, email: parsed.data.email, phone: parsed.data.phone ?? null,
      area: parsed.data.area ?? null, message: parsed.data.message,
    });
    if (dbError) { setStatus("idle"); setError("Não foi possível enviar agora. Tente novamente."); return; }
    setStatus("sent");
  }

  return (
    <SiteLayout>
      <PageHeader eyebrow="Contato" title="Conte um pouco sobre o seu caso.">Retornaremos para agendar uma conversa inicial.</PageHeader>
      <section className="mx-auto max-w-2xl px-6 py-16">
        {status === "sent" ? (
          <div role="status" className="border border-accent bg-secondary p-8">
            <h2 className="font-display text-2xl">Mensagem enviada</h2>
            <p className="mt-2 text-muted-foreground">Obrigada pelo contato. Em breve você receberá um retorno.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-5" noValidate>
            <label className="block"><span className="text-sm">Nome</span><input name="name" maxLength={100} className={field} /></label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block"><span className="text-sm">E-mail</span><input name="email" type="email" maxLength={255} className={field} /></label>
              <label className="block"><span className="text-sm">Telefone (opcional)</span><input name="phone" maxLength={30} className={field} /></label>
            </div>
            <label className="block"><span className="text-sm">Área</span>
              <select name="area" className={field} defaultValue="">
                <option value="">Não sei / Outra</option>
                {areas.map((a) => <option key={a.slug} value={a.title}>{a.title}</option>)}
              </select>
            </label>
            <label className="block"><span className="text-sm">Mensagem</span><textarea name="message" rows={6} maxLength={2000} className={field} /></label>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <button type="submit" disabled={status === "sending"} className="rounded-sm bg-primary px-8 py-3 text-sm text-primary-foreground hover:opacity-90 disabled:opacity-60">
              {status === "sending" ? "Enviando..." : "Enviar mensagem"}
            </button>
          </form>
        )}
      </section>
    </SiteLayout>
  );
}
