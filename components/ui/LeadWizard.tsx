"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/constants";
import { trackLead } from "@/lib/analytics";

// Quem conversa no chat. Sem o arquivo da foto, aparecem as iniciais.
const ATENDENTE = {
  nome: "Alison Lima",
  cargo: "Fundador da BrandCode",
  iniciais: "AL",
  foto: "/images/atendente.jpg",
};

// Referência de preço informada na conversa (único lugar do site com valores).
const PRECO_PROJETO = "R$\u00a03\u00a0mil";
const PRECO_PROTOTIPO = "R$\u00a0700";

const SOLUCOES = [
  "Sistema de Gestão (ERP / CRM)",
  "App Mobile (iOS / Android)",
  "Chatbot / Automação WhatsApp",
  "Plataforma SaaS ou Marketplace",
  "Inteligência Artificial",
  "Integração entre sistemas",
  "Ainda não sei, quero ajuda",
];

const PRAZOS = ["O quanto antes, em até 2 meses", "De 3 a 6 meses", "Sem pressa, estou planejando"];

const SO_PESQUISANDO = "Por enquanto só pesquisando";
const MOMENTOS = [
  "Faz sentido, quero seguir",
  "Quero começar pelo protótipo",
  "Quero entender melhor",
  SO_PESQUISANDO,
];

const SAUDACAO = [
  "Oi! Aqui é Alison, da BrandCode Solutions 👋",
  "Me conta: o que você precisa construir?",
];

type Etapa = "solucao" | "prazo" | "momento" | "frase" | "nome" | "enviar" | "pesquisando";
interface Mensagem {
  de: "nos" | "cliente";
  texto: string;
  hora: string;
}
const RESPOSTAS_VAZIAS = { solucao: "", prazo: "", momento: "", frase: "", nome: "" };

const WA_ICON = (
  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// Fluxo de qualificação único do site: um chat guiado (LeadWizardModal, montado
// no layout) que qualquer botão abre com abrirQualificacao(). Nenhum botão leva
// direto ao WhatsApp; o WhatsApp só abre no fim da conversa.
const EVENTO_ABRIR = "bc:abrir-qualificacao";

export function abrirQualificacao() {
  window.dispatchEvent(new Event(EVENTO_ABRIR));
}

const FOCO = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400";

function horaAgora() {
  return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

export function LeadWizardModal() {
  const [open, setOpen] = useState(false);
  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [etapa, setEtapa] = useState<Etapa | null>(null); // null: digitando
  const [respostas, setRespostas] = useState(RESPOSTAS_VAZIAS);
  const [texto, setTexto] = useState("");
  const [temFoto, setTemFoto] = useState(true);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fimRef = useRef<HTMLDivElement>(null);
  const respostaRef = useRef<HTMLDivElement>(null);
  const campoRef = useRef<HTMLInputElement>(null);
  const iniciado = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Mostra "digitando" e solta as mensagens uma a uma; no fim libera a resposta.
  function falar(textos: string[], proxima: Etapa) {
    clearTimeout(timer.current);
    setEtapa(null);
    const proximaMensagem = (i: number) => {
      timer.current = setTimeout(() => {
        setMensagens((m) => [...m, { de: "nos", texto: textos[i], hora: horaAgora() }]);
        if (i + 1 < textos.length) proximaMensagem(i + 1);
        else setEtapa(proxima);
      }, Math.min(1500, 500 + textos[i].length * 9));
    };
    proximaMensagem(0);
  }

  function recomecar() {
    setMensagens([]);
    setRespostas(RESPOSTAS_VAZIAS);
    setTexto("");
    falar(SAUDACAO, "solucao");
  }

  // Fechar sem enviar guarda a conversa: ao reabrir, continua de onde parou.
  useEffect(() => {
    const abrir = () => {
      setOpen(true);
      if (!iniciado.current) {
        iniciado.current = true;
        recomecar();
      }
    };
    window.addEventListener(EVENTO_ABRIR, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR, abrir);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // <dialog> nativo: prende o foco, fecha com Esc e devolve o foco ao botão de origem.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d || !open) return;
    if (!d.open) d.showModal();
    document.body.style.overflow = "hidden";
    // No celular, acompanha a altura que sobra quando o teclado abre.
    const vv = window.visualViewport;
    const ajustar = () => vv && d.style.setProperty("--chat-h", `${vv.height}px`);
    ajustar();
    vv?.addEventListener("resize", ajustar);
    return () => {
      vv?.removeEventListener("resize", ajustar);
      document.body.style.overflow = "";
      if (d.open) d.close();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    fimRef.current?.scrollIntoView({ block: "end" });
    if (!etapa) return;
    const digita = etapa === "frase" || etapa === "nome";
    // No toque, não abre o teclado sozinho.
    if (digita && window.matchMedia("(pointer: fine)").matches) campoRef.current?.focus();
    else respostaRef.current?.focus({ preventScroll: true });
  }, [open, mensagens, etapa]);

  function responder(valor: string) {
    if (!etapa) return;
    setMensagens((m) => [...m, { de: "cliente", texto: valor, hora: horaAgora() }]);
    setTexto("");
    if (etapa === "solucao") {
      setRespostas((r) => ({ ...r, solucao: valor }));
      falar(["Boa! E pra quando você precisa?"], "prazo");
    } else if (etapa === "prazo") {
      setRespostas((r) => ({ ...r, prazo: valor }));
      falar(
        [
          `Anotado. Pra você já ter uma ideia: nossos projetos ficam a partir de ${PRECO_PROJETO}, e o valor varia conforme o tamanho do sistema.`,
          `Também dá pra começar pelo protótipo, por apenas ${PRECO_PROTOTIPO}. Você recebe as telas reais do seu sistema pra clicar, navegar e ver como vai ficar, antes de investir em fazer tudo funcionar.`,
          "O que faz mais sentido pra você agora?",
        ],
        "momento"
      );
    } else if (etapa === "momento") {
      setRespostas((r) => ({ ...r, momento: valor }));
      if (valor === SO_PESQUISANDO) {
        falar(
          ["Sem problema! Dá uma olhada no que já fizemos e, quando quiser tirar a ideia do papel, é só me chamar aqui."],
          "pesquisando"
        );
      } else {
        falar(["Legal! Em uma frase, o que o sistema precisa resolver?"], "frase");
      }
    } else if (etapa === "pesquisando") {
      setRespostas((r) => ({ ...r, momento: "Quero entender melhor" }));
      falar(["Que bom! Em uma frase, o que o sistema precisa resolver?"], "frase");
    } else if (etapa === "frase") {
      setRespostas((r) => ({ ...r, frase: valor }));
      falar(["Entendi. E como você se chama?"], "nome");
    } else if (etapa === "nome") {
      setRespostas((r) => ({ ...r, nome: valor }));
      falar(
        [`Prazer, ${valor}! Já deixei sua mensagem pronta. É só enviar que a gente continua pelo WhatsApp.`],
        "enviar"
      );
    }
  }

  function enviarTexto(e: React.FormEvent) {
    e.preventDefault();
    if (texto.trim()) responder(texto.trim());
  }

  function enviarWhatsApp() {
    const mensagem = [
      `Olá! Sou ${respostas.nome}.`,
      `Preciso de: ${respostas.solucao}`,
      `Prazo: ${respostas.prazo}`,
      `Momento: ${respostas.momento}`,
      `O que precisa resolver: ${respostas.frase}`,
      // Primeira parte do título: mostra qual página (e qual anúncio) trouxe o contato
      `Vim da página: ${document.title.split(" | ")[0]}`,
    ].join("\n");
    trackLead("wizard");
    // Conversão do Google Ads (só dispara nas rotas listadas em app/layout.tsx)
    (window as unknown as { bcTrackWhatsApp?: () => void }).bcTrackWhatsApp?.();
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener,noreferrer");
    setOpen(false);
    iniciado.current = false;
  }

  const avatar = (tamanho: string) =>
    temFoto ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={ATENDENTE.foto}
        alt=""
        onError={() => setTemFoto(false)}
        className={`${tamanho} flex-shrink-0 rounded-full object-cover`}
      />
    ) : (
      <span
        aria-hidden="true"
        className={`${tamanho} flex flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white`}
      >
        {ATENDENTE.iniciais}
      </span>
    );

  const opcoes =
    etapa === "solucao" ? SOLUCOES
    : etapa === "prazo" ? PRAZOS
    : etapa === "momento" ? MOMENTOS
    : etapa === "pesquisando" ? ["Mudei de ideia, quero conversar"]
    : [];
  const digitaTexto = etapa === "frase" || etapa === "nome";
  const botaoTopo = `flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white ${FOCO}`;

  return (
    <dialog
      ref={dialogRef}
      aria-label={`Conversa com ${ATENDENTE.nome}`}
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      className="lead-dialog m-0 max-h-none w-screen max-w-none items-center justify-center bg-transparent p-0 open:flex sm:p-4"
    >
      <div className="flex h-full w-full flex-col overflow-hidden bg-[#0A0F1E] shadow-2xl sm:h-[min(720px,100%)] sm:max-w-[440px] sm:rounded-3xl sm:border sm:border-white/10">
        {/* Topo */}
        <div className="flex flex-shrink-0 items-center gap-3 border-b border-white/10 bg-[#0D1A33] py-2.5 pl-4 pr-2">
          {avatar("h-11 w-11")}
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold leading-tight text-white">{ATENDENTE.nome}</p>
            <p className="truncate text-xs text-slate-300">{etapa ? ATENDENTE.cargo : "digitando…"}</p>
          </div>
          <button type="button" onClick={recomecar} aria-label="Recomeçar a conversa" title="Recomeçar" className={botaoTopo}>
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4v5h5M4.6 9A8 8 0 1112 20a8 8 0 01-7.4-5" />
            </svg>
          </button>
          <button type="button" onClick={() => setOpen(false)} aria-label="Fechar" className={botaoTopo}>
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Conversa */}
        <div className="lead-fundo min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
          <div role="log" aria-live="polite" className="flex flex-col gap-2">
            <p className="mx-auto mb-1 rounded-lg bg-[#16213A] px-3 py-1 text-xs text-slate-300">Hoje</p>
            {mensagens.map((m, i) =>
              m.de === "nos" ? (
                <div key={i} className="lead-msg flex items-end gap-2 pr-8">
                  {avatar("h-8 w-8")}
                  <div className="rounded-2xl rounded-bl-md bg-[#1A2744] px-3.5 py-2 text-[0.95rem] leading-snug text-slate-50">
                    {m.texto}
                    <span className="float-right ml-3 mt-1.5 text-[0.68rem] leading-none text-slate-400">{m.hora}</span>
                  </div>
                </div>
              ) : (
                <div key={i} className="lead-msg flex justify-end pl-12">
                  <div className="min-w-0 break-words rounded-2xl rounded-br-md bg-blue-600 px-3.5 py-2 text-[0.95rem] leading-snug text-white">
                    {m.texto}
                    <span className="float-right ml-3 mt-1.5 flex items-center gap-1 text-[0.68rem] leading-none text-blue-100">
                      {m.hora}
                      <svg className="h-3 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 18 12" aria-hidden="true">
                        <path d="M1 6.5L4.5 10 11 2M7.5 9l1 1L15 2" />
                      </svg>
                    </span>
                  </div>
                </div>
              )
            )}
          </div>

          {!etapa && (
            <div className="mt-2 flex items-end gap-2" aria-hidden="true">
              {avatar("h-8 w-8")}
              <div className="flex gap-1 rounded-2xl rounded-bl-md bg-[#1A2744] px-4 py-3.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="lead-ponto h-2 w-2 rounded-full bg-slate-400" style={{ animationDelay: `${i * 0.16}s` }} />
                ))}
              </div>
            </div>
          )}

          {/* Respostas prontas */}
          {opcoes.length > 0 && (
            <div ref={respostaRef} tabIndex={-1} className="lead-msg mt-4 flex flex-col items-end gap-2 pl-10 outline-none">
              {etapa === "pesquisando" && (
                <Link
                  href="/portfolio"
                  onClick={() => setOpen(false)}
                  className={`flex min-h-11 items-center rounded-2xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500 ${FOCO}`}
                >
                  Ver o portfólio
                </Link>
              )}
              {opcoes.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => responder(o)}
                  className={`min-h-11 cursor-pointer rounded-2xl border border-blue-400/50 bg-[#0D1A33] px-4 py-2 text-right text-sm font-medium text-blue-200 transition-colors hover:border-blue-400 hover:bg-blue-600 hover:text-white ${FOCO}`}
                >
                  {o}
                </button>
              ))}
            </div>
          )}
          <div ref={fimRef} className="h-2" />
        </div>

        {/* Rodapé: campo de texto ou envio */}
        <div className="flex-shrink-0 bg-[#0D1A33] px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
          {etapa === "enviar" ? (
            <div ref={respostaRef} tabIndex={-1} className="outline-none">
              <button
                type="button"
                onClick={enviarWhatsApp}
                className={`flex min-h-13 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-base font-bold text-[#06281A] transition hover:brightness-110 active:scale-[0.98] ${FOCO}`}
              >
                {WA_ICON}
                Enviar no WhatsApp
              </button>
            </div>
          ) : (
            <form onSubmit={enviarTexto} className="flex items-center gap-2">
              <input
                ref={campoRef}
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                disabled={!digitaTexto}
                maxLength={etapa === "nome" ? 60 : 240}
                autoComplete={etapa === "nome" ? "name" : "off"}
                aria-label={etapa === "nome" ? "Seu nome" : "Sua resposta"}
                placeholder={etapa === "nome" ? "Digite seu nome" : etapa === "frase" ? "Ex: controlar pedidos e estoque" : etapa ? "Escolha uma opção acima" : ""}
                className="h-12 min-w-0 flex-1 rounded-full border border-white/10 bg-[#1A2744] px-4 text-base text-white outline-none transition-colors placeholder:text-slate-400 focus:border-blue-400"
              />
              <button
                type="submit"
                disabled={!digitaTexto || !texto.trim()}
                aria-label="Enviar resposta"
                className={`flex h-12 w-12 flex-shrink-0 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-default disabled:opacity-40 ${FOCO}`}
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.4 20.4L21 12 3.4 3.6 3.4 10.1 15 12 3.4 13.9z" />
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}

interface LeadWizardProps {
  ctaLabel?: string;
  fallbackMsg?: string;
  variant?: "hero" | "inline";
}

export default function LeadWizard({
  ctaLabel = "Quero um orçamento",
  variant = "hero",
}: LeadWizardProps) {
  return (
    <>
      {/* Trigger button */}
      <button
        onClick={abrirQualificacao}
        className={`inline-flex items-center gap-2.5 font-semibold transition-all duration-200 hover:brightness-110 active:scale-[0.98] ${
          variant === "hero"
            ? "text-base w-full sm:w-auto justify-center"
            : "text-sm"
        }`}
        style={{
          background: "#25D366",
          color: "#fff",
          borderRadius: "8px",
          padding: variant === "hero" ? "14px 32px" : "10px 20px",
          border: "none",
          cursor: "pointer",
        }}
      >
        {WA_ICON}
        {ctaLabel}
      </button>

    </>
  );
}
