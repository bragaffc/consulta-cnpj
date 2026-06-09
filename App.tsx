import { useState } from "react";
import "./index.css";

export default function App() {
  const [cnpj, setCnpj] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [dados, setDados] = useState<any>(null);

  const limpar = (valor: string) => valor.replace(/\D/g, "");

  const consultar = async () => {
    const cnpjLimpo = limpar(cnpj);

    if (cnpjLimpo.length !== 14) {
      setErro("Informe um CNPJ válido com 14 dígitos.");
      return;
    }

    setLoading(true);
    setErro("");
    setDados(null);

    try {
      const resposta = await fetch(`https://publica.cnpj.ws/cnpj/${cnpjLimpo}`);

      if (!resposta.ok) {
        throw new Error("CNPJ não encontrado ou API indisponível.");
      }

      const json = await resposta.json();
      setDados(json);
    } catch (e: any) {
      setErro(e.message || "Erro ao consultar CNPJ.");
    } finally {
      setLoading(false);
    }
  };

  const estabelecimento = dados?.estabelecimento;

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">Consulta CNPJ</h1>
        <p className="mt-2 text-slate-400">
          Consulta cadastral pública via CNPJ.ws
        </p>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <label className="text-sm text-slate-300">CNPJ</label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              value={cnpj}
              onChange={(e) => setCnpj(e.target.value)}
              placeholder="00.000.000/0000-00"
              className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
            />
            <button
              onClick={consultar}
              disabled={loading}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white disabled:opacity-60"
            >
              {loading ? "Consultando..." : "Consultar"}
            </button>
          </div>

          {erro && (
            <p className="mt-4 rounded-xl border border-red-800 bg-red-950/40 p-3 text-sm text-red-300">
              {erro}
            </p>
          )}
        </section>

        {dados && (
          <section className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold">{dados.razao_social}</h2>
            <p className="text-slate-400">
              {estabelecimento?.nome_fantasia || "Sem nome fantasia informado"}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <Info titulo="Situação" valor={estabelecimento?.situacao_cadastral} />
              <Info titulo="Capital social" valor={dados.capital_social} />
              <Info titulo="Natureza jurídica" valor={dados.natureza_juridica?.descricao} />
              <Info titulo="Data de abertura" valor={estabelecimento?.data_inicio_atividade} />
              <Info titulo="Cidade/UF" valor={`${estabelecimento?.cidade?.nome || ""}/${estabelecimento?.estado?.sigla || ""}`} />
              <Info titulo="E-mail" valor={estabelecimento?.email} />
              <Info titulo="Telefone" valor={`${estabelecimento?.ddd1 || ""} ${estabelecimento?.telefone1 || ""}`} />
              <Info titulo="CNAE principal" valor={estabelecimento?.atividade_principal?.descricao} />
            </div>

            <div>
              <h3 className="mt-4 font-semibold">Endereço</h3>
              <p className="text-slate-400">
                {estabelecimento?.tipo_logradouro} {estabelecimento?.logradouro}, {estabelecimento?.numero}
                {estabelecimento?.complemento ? ` - ${estabelecimento.complemento}` : ""} - {estabelecimento?.bairro}
              </p>
            </div>

            <div>
              <h3 className="mt-4 font-semibold">Quadro societário</h3>
              <ul className="mt-2 space-y-2 text-slate-400">
                {(dados.socios || []).map((socio: any, index: number) => (
                  <li key={index}>
                    {socio.nome} — {socio.qualificacao_socio?.descricao}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function Info({ titulo, valor }: { titulo: string; valor: any }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
      <p className="text-xs uppercase text-slate-500">{titulo}</p>
      <p className="mt-1 text-sm text-slate-200">{valor || "Não informado"}</p>
    </div>
  );
}
