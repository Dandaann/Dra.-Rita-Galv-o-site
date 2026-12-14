import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqItems } from "@/lib/site";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-secondary py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent-deep" aria-hidden="true" />
              <span className="text-sm font-medium text-accent-deep">Dúvidas frequentes</span>
            </div>
            <h2 className="mt-4 font-display text-3xl leading-tight font-medium text-foreground sm:text-4xl">
              Orientações iniciais antes da sua consulta
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Respostas diretas sobre como funciona o atendimento, prazos em casos urgentes,
              honorários de consulta e contratação de palestras.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border bg-background">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-secondary/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-deep"
                    >
                      <span className="font-display text-lg leading-snug font-medium text-foreground sm:text-xl">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-accent-deep transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-6 pb-6 text-base leading-relaxed text-muted-foreground"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
