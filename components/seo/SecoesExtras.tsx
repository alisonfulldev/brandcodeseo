import extras from "@/data/conteudo/extras.json";
import type { SecaoPost } from "@/lib/blog";
import TextoRico from "@/components/blog/TextoRico";

interface Extra {
  atualizadoEm: string;
  secoes: SecaoPost[];
}

const conteudoExtra: Record<string, Extra> = extras;

export function dataDeRevisao(slug: string): string | undefined {
  return conteudoExtra[slug]?.atualizadoEm;
}

/** Seções de aprofundamento (comparativos e guias) das páginas prioritárias. */
export default function SecoesExtras({ slug }: { slug: string }) {
  const extra = conteudoExtra[slug];
  if (!extra) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-gray-600 leading-relaxed">
        {extra.secoes.map((secao) => (
          <div key={secao.titulo}>
            <h2 className="text-2xl font-extrabold text-[#0A1628] mb-4">{secao.titulo}</h2>
            {secao.paragrafos?.map((p) => (
              <p key={p.slice(0, 50)} className="mb-4"><TextoRico texto={p} /></p>
            ))}
            {secao.lista && (
              <ul className="list-disc pl-5 space-y-2 mb-4">
                {secao.lista.map((item) => (
                  <li key={item.slice(0, 50)}><TextoRico texto={item} /></li>
                ))}
              </ul>
            )}
            {secao.tabela && (
              <div className="overflow-x-auto mb-4">
                <table className="w-full min-w-[520px] text-sm border border-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      {secao.tabela.cabecalho.map((c) => (
                        <th key={c} scope="col" className="text-left font-semibold text-[#0A1628] px-4 py-3 border-b border-gray-200">{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {secao.tabela.linhas.map((linha) => (
                      <tr key={linha[0]} className="border-b border-gray-100">
                        {linha.map((celula, i) => (
                          <td key={i} className="px-4 py-3 align-top"><TextoRico texto={celula} /></td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {secao.paragrafosFinais?.map((p) => (
              <p key={p.slice(0, 50)} className="mb-4"><TextoRico texto={p} /></p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
