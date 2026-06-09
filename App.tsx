import { useCallback } from "react";
import { CnpjForm } from "./components/CnpjForm";
import { CnpjResult } from "./components/CnpjResult";
import { ResultSkeleton } from "./components/ResultSkeleton";
import { Card } from "./components/ui/Card";
import { Button } from "./components/ui/Button";
import { BuildingIcon, SearchIcon } from "./components/ui/Icons";
import { useCnpjLookup } from "./hooks/useCnpjLookup";

function EmptyState() {
  return (
    <Card className="border-dashed">
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <span className="mb-3 rounded-xl bg-ink-800 p-3 text-accent">
          <SearchIcon width={28} height={28} />
        </span>
        <p className="text-sm font-medium text-slate-300">
          Informe um CNPJ para iniciar a consulta
        </p>
        <p className="mt-1 max-w-sm text-xs text-slate-500">
          Os dados são obtidos diretamente da base pública da Receita Federal
          via API CNPJ.ws.
        </p>
      </div>
    </Card>
  );
}

function ErrorState({
  message,
  detail,
  onRetry,
}: {
  message: string;
  detail?: string | null;
  onRetry: () => void;
}) {
  return (
    <Card className="border-danger/40">
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-danger">{message}</p>
          {detail && <p className="mt-1 text-xs text-slate-400">{detail}</p>}
        </div>
        <Button variant="danger" size="sm" onClick={onRetry}>
          Nova consulta
        </Button>
      </div>
    </Card>
  );
}

export default function App() {
  const { status, data, error, errorDetail, lookup, reset } = useCnpjLookup();

  const handleSubmit = useCallback(
    (cnpj: string) => {
      lookup(cnpj);
    },
    [lookup],
  );

  return (
    <div className="mx-auto flex min-h-full max-w-4xl flex-col px-4 py-6 sm:px-6 sm:py-10">
      {/* Header */}
      <header className="mb-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 text-accent ring-1 ring-accent/30">
          <BuildingIcon width={22} height={22} />
        </span>
        <div>
          <h1 className="text-base font-semibold text-slate-100">
            Consulta CNPJ
          </h1>
          <p className="text-xs text-slate-500">
            Painel cadastral para escritório contábil
          </p>
        </div>
      </header>

      {/* Formulario */}
      <Card className="mb-5">
        <CnpjForm loading={status === "loading"} onSubmit={handleSubmit} />
      </Card>

      {/* Resultado */}
      <main className="flex-1">
        {status === "idle" && <EmptyState />}
        {status === "loading" && <ResultSkeleton />}
        {status === "error" && error && (
          <ErrorState message={error} detail={errorDetail} onRetry={reset} />
        )}
        {status === "success" && data && <CnpjResult data={data} />}
      </main>

      <footer className="mt-8 border-t border-ink-800 pt-4 text-center text-xs text-slate-600">
        Dados públicos via{" "}
        <span className="text-slate-500">publica.cnpj.ws</span> · uso interno do
        escritório
      </footer>
    </div>
  );
}
