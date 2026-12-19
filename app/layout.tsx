import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { LeadWizardModal } from "@/components/ui/LeadWizard";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, OG_IMAGE } from "@/lib/constants";
import { siteGraphSchema } from "@/lib/seo/schema";

// ─── Fontes ───────────────────────────────────────────────────────────────────

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

// ─── Google Analytics 4 ───────────────────────────────────────────────────────

const GA_ID = "G-SSYB2EDFJY";

// ─── Metadata base global ─────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Software House | Sistemas, Apps e Automações`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords:
    "desenvolvimento de software, software sob medida, sistema web, app mobile, automação de processos, chatbot whatsapp, inteligência artificial, erp personalizado, crm sob medida, software house",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Software House | Sistemas, Apps e Automações`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Agência digital especializada em sites que vendem`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Software House | Sistemas, Apps e Automações`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
    creator: "@brandcodesol",
  },
};

// ─── Layout ───────────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable} h-full`}>
      <head>
        {/* Schema.org — empresa, site e equipe (@graph com @id) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraphSchema()) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased bg-white text-gray-900">
        {/* Google Analytics 4 — carregado após interação para não bloquear LCP */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', {
                  page_path: window.location.pathname,
                  anonymize_ip: true,
                });
                gtag('config', 'AW-18534935387');
              `}
            </Script>
            {/* Conversão: todo clique em link de WhatsApp vira generate_lead (importado no Google Ads) */}
            <Script id="ga4-whatsapp-lead" strategy="afterInteractive">
              {`
                document.addEventListener('click', function (e) {
                  var a = e.target.closest && e.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
                  if (!a || typeof gtag !== 'function') return;
                  gtag('event', 'generate_lead', {
                    method: 'whatsapp',
                    page_path: window.location.pathname,
                  });
                }, true);
              `}
            </Script>
            {/* Google Ads: conversão de clique no WhatsApp, só na home, nas 3 páginas /site-para-* e em /software-sob-medida, /sobre, /contato, /portfolio e nas páginas da campanha de sistemas (indústria, transportadora, gestão de obras, ERP e gestão escolar) */}
            <Script id="gads-whatsapp-conversion" strategy="afterInteractive">
              {`
                window.bcTrackWhatsApp = function () {
                  var path = location.pathname.replace(/\\/$/, '') || '/';
                  var labels = {
                    '/': 'AW-18534935387/WjwSCOSahcsdENvWkoZF',
                    '/site-para-psicologos': 'AW-18534935387/k1dmCOeahcsdENvWkoZF',
                    '/site-para-advogados': 'AW-18534935387/An2-COqahcsdENvWkoZF',
                    '/site-para-clinicas': 'AW-18534935387/lBtoCO2ahcsdENvWkoZF',
                    '/software-sob-medida': 'AW-18534935387/WjwSCOSahcsdENvWkoZF',
                    '/sobre': 'AW-18534935387/WjwSCOSahcsdENvWkoZF',
                    '/contato': 'AW-18534935387/WjwSCOSahcsdENvWkoZF',
                    '/portfolio': 'AW-18534935387/WjwSCOSahcsdENvWkoZF',
                    '/sistema-para/industria': 'AW-18534935387/WjwSCOSahcsdENvWkoZF',
                    '/sistema-para/transportadora': 'AW-18534935387/WjwSCOSahcsdENvWkoZF',
                    '/desenvolvimento-de/sistema-de-gestao-de-obras': 'AW-18534935387/WjwSCOSahcsdENvWkoZF',
                    '/desenvolvimento-de/erp': 'AW-18534935387/WjwSCOSahcsdENvWkoZF',
                    '/desenvolvimento-de/sistema-de-gestao-escolar': 'AW-18534935387/WjwSCOSahcsdENvWkoZF'
                  };
                  var sendTo = labels[path];
                  if (!sendTo || typeof gtag !== 'function') return;
                  gtag('event', 'conversion', { send_to: sendTo, value: 1.0, currency: 'BRL' });
                };

                // Cliques em qualquer link de WhatsApp (botões, flutuante etc.)
                document.addEventListener('click', function (e) {
                  var link = e.target.closest && e.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"], a[href*="whatsapp.com/send"]');
                  if (link) window.bcTrackWhatsApp();
                }, true);
              `}
            </Script>
          </>
        )}

        <Header />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* Botão fixo WhatsApp — visível em todas as páginas */}
        <WhatsAppButton fixed />

        {/* Fluxo de qualificação: único modal do site, aberto por todos os botões de orçamento/WhatsApp */}
        <LeadWizardModal />
      </body>
    </html>
  );
}
