"use client";

import { abrirQualificacao } from "@/components/ui/LeadWizard";

// Botão com a aparência que a página quiser, que abre o fluxo de qualificação
// (o WhatsApp só abre no fim do fluxo).
export default function BotaoQualificacao({
  className = "",
  style,
  children,
  ariaLabel,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      onClick={abrirQualificacao}
      aria-label={ariaLabel}
      className={`cursor-pointer ${className}`}
      style={style}
    >
      {children}
    </button>
  );
}
