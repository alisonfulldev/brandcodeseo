import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, breadcrumbSchema, serviceSchema } from "@/lib/seo/schema";
import { SITE_URL, WHATSAPP_URL } from "@/lib/constants";
import { SITE_NICHO_PRECO, SITE_NICHO_MENSAL, type SiteNicho } from "@/lib/sites-nicho";
import AnimatedSection from "@/components/ui/AnimatedSection";
import FAQ from "@/components/sections/FAQ";

export function siteNichoMetadata(n: SiteNicho): Metadata {
  return buildMetadata({
    title: n.meta.title,
    description: n.meta.description,
    slug: n.slug,
    keywords: n.meta.keywords,
  });
}

const waLink = (msg: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(msg)}`;

const IconWA = () => (
  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const IconCheck = () => (
  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

const SectionAccent = () => (
  <div style={{ width: 40, height: 3, background: "#3B82F6", borderRadius: 2, margin: "12px auto 0" }} />
);

const h2Style = { fontSize: "clamp(1.75rem, 4vw, 2.5rem)", letterSpacing: "-0.02em", color: "#F8FAFC" } as const;

function CtaWA({ msg, label, big = false }: { msg: string; label: string; big?: boolean }) {
  return (
    <a
      href={waLink(msg)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 btn-wa font-bold transition-all duration-200 hover:brightness-110 active:scale-95 ${big ? "text-lg" : "text-base"}`}
      style={{ background: "#25D366", color: "#fff", borderRadius: "8px", padding: big ? "14px 32px" : "13px 28px" }}
    >
      <IconWA />
      {label}
    </a>
  );
}

function renderTitulo(titulo: string, destaque: string) {
  if (!titulo.includes(destaque)) return titulo;
  const [a, b] = titulo.split(destaque);
  return (
    <>
      {a}
      <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg, #3B82F6, #60A5FA)" }}>
        {destaque}
      </span>
      {b}
    </>
  );
}

const INCLUSO = (local: string) => [
  `Design profissional feito para o seu ${local}`,
  "Até 6 seções: início, sobre, serviços, como funciona, dúvidas e contato",
  "Botão de WhatsApp com mensagem pronta",
  "Mapa com a localização e horários",
  "100% adaptado para celular",
  "SEO básico para aparecer no Google",
  "2 rodadas de ajustes",
  "Entrega em até 7 dias úteis",
];

const PASSOS = [
  { n: "01", t: "Conversa pelo WhatsApp", d: "Você nos conta como funciona seu atendimento e o que quer mostrar no site." },
  { n: "02", t: "Envio das informações", d: "Você manda textos, fotos e contatos. Se não tiver os textos, ajudamos a montar." },
  { n: "03", t: "Site pronto em até 7 dias úteis", d: "Criamos o site e você revisa. São 2 rodadas de ajustes inclusas." },
  { n: "04", t: "Site no ar", d: "Publicamos no seu domínio e você já pode divulgar e usar nos anúncios." },
];

export default function SiteNichoLanding({ n }: { n: SiteNicho }) {
  const url = `${SITE_URL}/${n.slug}`;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({ name: n.meta.title, description: n.meta.description, price: SITE_NICHO_PRECO, slug: n.slug })
          ),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(n.faqs)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Início", url: SITE_URL },
              { name: n.badge, url },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{
          background: "#0A0F1E",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      >
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] max-w-full h-[260px] rounded-full pointer-events-none"
          style={{ background: "#3B82F6", filter: "blur(100px)", opacity: 0.12 }}
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span
            className="inline-block text-xs font-semibold px-3 py-1.5 rounded-full mb-6"
            style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", color: "#93C5FD" }}
          >
            {n.badge}
          </span>
          <h1
            className="font-extrabold"
            style={{ fontSize: "clamp(2.1rem, 5.5vw, 3.6rem)", lineHeight: 1.1, letterSpacing: "-0.03em", color: "#F8FAFC" }}
          >
            {renderTitulo(n.titulo, n.destaque)}
          </h1>
          <p className="mt-6 text-lg max-w-2xl mx-auto" style={{ lineHeight: 1.75, color: "#CBD5E1" }}>
            {n.subtitulo}
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <CtaWA msg={n.waMsg} label="Quero meu site" big />
            <a href="#preco" className="text-sm font-medium hover:underline underline-offset-4" style={{ color: "#94A3B8" }}>
              Ver o que está incluso →
            </a>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm" style={{ color: "#94A3B8" }}>
            {[`R$ ${SITE_NICHO_PRECO} pagamento único`, "Pronto em até 7 dias úteis", "Adaptado ao celular", "Aparece no Google"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span style={{ color: "#3B82F6" }}><IconCheck /></span>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Dores */}
      <section className="py-20" style={{ background: "#0D1526" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-bold" style={h2Style}>Isso acontece com você?</h2>
            <SectionAccent />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {n.dores.map((d, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="dark-card flex items-start gap-4 p-5 h-full">
                  <div className="w-2 h-2 rounded-full flex-shrink-0 mt-2" style={{ background: "#3B82F6" }} />
                  <p className="text-sm" style={{ lineHeight: 1.75, color: "#CBD5E1" }}>{d}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <p className="text-center mt-10 text-sm" style={{ color: "#94A3B8" }}>
            Um site profissional resolve isso e trabalha por você 24 horas por dia.
          </p>
        </div>
      </section>

      {/* Recursos */}
      <section className="py-20" style={{ background: "#0A0F1E" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-bold" style={h2Style}>O que seu site vai ter</h2>
            <SectionAccent />
            <p className="mt-5 max-w-2xl mx-auto" style={{ lineHeight: 1.75, color: "#CBD5E1" }}>
              Pensado para {n.nome}: cada seção existe para o visitante confiar em você e chamar no WhatsApp.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {n.recursos.map((r, i) => (
              <AnimatedSection key={r.titulo} delay={i * 80}>
                <div className="dark-card p-6 h-full">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                    style={{ background: "rgba(59,130,246,0.1)", color: "#3B82F6" }}
                  >
                    <IconCheck />
                  </div>
                  <h3 className="font-bold text-lg mb-2" style={{ color: "#F8FAFC" }}>{r.titulo}</h3>
                  <p className="text-sm" style={{ lineHeight: 1.75, color: "#CBD5E1" }}>{r.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Ética */}
      <section className="py-20" style={{ background: "#0D1526" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="dark-card p-7 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-bold" style={{ ...h2Style, fontSize: "clamp(1.5rem, 3.2vw, 2rem)" }}>{n.etica.titulo}</h2>
                <p className="mt-4 text-sm" style={{ lineHeight: 1.75, color: "#CBD5E1" }}>{n.etica.texto}</p>
              </div>
              <ul className="flex flex-col gap-3">
                {n.etica.itens.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-sm" style={{ color: "#CBD5E1", lineHeight: 1.6 }}>
                    <span className="mt-0.5" style={{ color: "#3B82F6" }}><IconCheck /></span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Preço */}
      <section id="preco" className="py-20 scroll-mt-20" style={{ background: "#0A0F1E" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-bold" style={h2Style}>Preço direto, sem surpresa</h2>
            <SectionAccent />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-stretch">
            <AnimatedSection className="md:col-span-3">
              <div className="service-card-featured relative p-7 sm:p-9 h-full flex flex-col">
                <div className="text-xs font-bold tracking-widest mb-3" style={{ color: "#3B82F6" }}>
                  SITE PROFISSIONAL PARA {n.nome.toUpperCase()}
                </div>
                <div className="flex items-end gap-2">
                  <span className="font-extrabold" style={{ fontSize: "3.25rem", lineHeight: 1, letterSpacing: "-0.02em", color: "#F8FAFC" }}>
                    R$ {SITE_NICHO_PRECO}
                  </span>
                  <span className="text-sm mb-1.5" style={{ color: "#94A3B8" }}>pagamento único</span>
                </div>
                <ul className="mt-7 flex flex-col gap-3 flex-1">
                  {INCLUSO(n.local).map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-sm" style={{ color: "#CBD5E1", lineHeight: 1.6 }}>
                      <span className="mt-0.5" style={{ color: "#3B82F6" }}><IconCheck /></span>
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <CtaWA msg={n.waMsg} label="Quero meu site por R$ 397" />
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection className="md:col-span-2" delay={100}>
              <div className="dark-card p-7 h-full flex flex-col">
                <div className="text-xs font-bold tracking-widest mb-3" style={{ color: "#94A3B8" }}>
                  OPCIONAL
                </div>
                <h3 className="font-bold text-lg" style={{ color: "#F8FAFC" }}>Hospedagem e manutenção</h3>
                <div className="mt-3 flex items-end gap-1.5">
                  <span className="font-extrabold" style={{ fontSize: "2.25rem", lineHeight: 1, color: "#F8FAFC" }}>R$ {SITE_NICHO_MENSAL}</span>
                  <span className="text-sm mb-1" style={{ color: "#94A3B8" }}>/mês</span>
                </div>
                <p className="mt-4 text-sm" style={{ lineHeight: 1.7, color: "#CBD5E1" }}>
                  Para quem não tem hospedagem e quer deixar tudo com a gente.
                </p>
                <ul className="mt-5 flex flex-col gap-3">
                  {["Site sempre no ar", "Cadeado de segurança (SSL)", "Atualizações técnicas", "Suporte pelo WhatsApp"].map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-sm" style={{ color: "#CBD5E1" }}>
                      <span className="mt-0.5" style={{ color: "#3B82F6" }}><IconCheck /></span>
                      {it}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-6 text-xs" style={{ color: "#94A3B8", lineHeight: 1.6 }}>
                  Já tem hospedagem? Publicamos o site nela, sem mensalidade.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="py-20" style={{ background: "#0D1526" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-bold" style={h2Style}>Como funciona</h2>
            <SectionAccent />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PASSOS.map((p, i) => (
              <AnimatedSection key={p.n} delay={i * 100}>
                <div className="dark-card p-6 h-full">
                  <div className="text-xs font-bold tracking-widest mb-3" style={{ color: "#3B82F6" }}>{p.n}</div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "#F8FAFC" }}>{p.t}</h3>
                  <p className="text-sm" style={{ lineHeight: 1.7, color: "#CBD5E1" }}>{p.d}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <FAQ items={n.faqs} title="Perguntas Frequentes" />

      {/* CTA final */}
      <section
        className="py-20 text-center relative overflow-hidden"
        style={{
          background: "#0A0F1E",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] max-w-full h-[200px] rounded-full pointer-events-none"
          style={{ background: "#3B82F6", filter: "blur(80px)", opacity: 0.1 }}
          aria-hidden="true"
        />
        <div className="relative max-w-3xl mx-auto px-4">
          <AnimatedSection>
            <h2 className="font-bold mb-4" style={h2Style}>{n.ctaFinal.titulo}</h2>
            <p className="mb-10 text-lg" style={{ lineHeight: 1.75, color: "#CBD5E1" }}>{n.ctaFinal.texto}</p>
            <CtaWA msg={n.waMsg} label="Quero meu site" big />
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-xs" style={{ color: "#94A3B8" }}>
              {[`R$ ${SITE_NICHO_PRECO} pagamento único`, "Pronto em até 7 dias úteis", "2 rodadas de ajustes"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span style={{ color: "#3B82F6" }}><IconCheck /></span>
                  {t}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
