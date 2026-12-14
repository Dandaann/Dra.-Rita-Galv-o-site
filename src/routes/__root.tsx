import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { siteConfig } from "../lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-left">
        <p className="text-sm font-medium text-accent-deep">Erro 404</p>
        <h1 className="mt-2 font-display text-4xl font-medium text-foreground">
          Página não encontrada
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          O endereço acessado não existe ou foi movido. Retorne à página inicial para conhecer as
          áreas de atuação ou agendar um atendimento.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-soft"
          >
            Voltar ao início
          </Link>
          <Link
            to="/contato"
            className="inline-flex items-center justify-center rounded-sm border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Ir para contato
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-left">
        <p className="text-sm font-medium text-accent-deep">Instabilidade temporária</p>
        <h1 className="mt-2 font-display text-3xl font-medium text-foreground">
          Não foi possível carregar esta página
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Tente recarregar a página agora ou volte para o início.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-soft"
          >
            Tentar novamente
          </button>
          <a
            href={import.meta.env.BASE_URL}
            className="inline-flex items-center justify-center rounded-sm border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${siteConfig.shortLawyerName} — ${siteConfig.brand}` },
      {
        name: "description",
        content:
          "Advogada em Belo Horizonte (OAB/MG 184.815). Atuação em Direito de Família, Direito da Mulher, Direitos Humanos, Igualdade Racial, ECA, Cível, Consumidor e Educação Jurídica.",
      },
      { name: "keywords", content: siteConfig.seoKeywords },
      { name: "author", content: `${siteConfig.lawyerName} — ${siteConfig.oab}` },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: siteConfig.brand },
      { property: "og:title", content: `${siteConfig.shortLawyerName} — ${siteConfig.brand}` },
      {
        property: "og:description",
        content:
          "Defesa estratégica dos seus direitos com clareza, firmeza e compromisso humano. Atendimento presencial em BH e on-line para todo o Brasil.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.svg?v=2`, type: "image/svg+xml" },
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.ico?v=2`, sizes: "any" },
      { rel: "apple-touch-icon", href: `${import.meta.env.BASE_URL}apple-touch-icon.png?v=2` },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
