# Consulta CNPJ — Painel Contábil

SaaS de consulta de CNPJ para escritório contábil. Stack: **React 18 + TypeScript + Vite + TailwindCSS**, dark mode, mobile-first, sem dependências de UI externas. Os dados vêm da API pública `publica.cnpj.ws`.

## Funcionalidades

- Campo de CNPJ com máscara automática (`00.000.000/0000-00`).
- Validação real dos dígitos verificadores (módulo 11).
- Loading via skeleton com shimmer.
- Tratamento de erro por status HTTP (400/404/429/5xx/rede).
- Cards com os campos principais (razão social, situação, endereço, CNAEs, sócios, capital social etc.).
- Visualizar JSON em árvore recursiva (objetos, arrays, listas de objetos) + raw.
- Copiar JSON para a área de transferência.
- Contador de campos preenchidos (com barra de progresso).
- Cancelamento de requisições concorrentes (`AbortController`).
- Acessibilidade: foco visível, `aria-*`, `prefers-reduced-motion`.

## Estrutura de pastas

```
cnpj-consulta/
├── index.html
├── package.json
├── vite.config.ts            # proxy /api -> publica.cnpj.ws (dev)
├── vercel.json               # rewrite /api -> upstream (produção) + SPA fallback
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── .gitignore
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css             # Tailwind + estilos base
    ├── vite-env.d.ts
    ├── types/
    │   └── cnpj.ts           # tipagem da resposta da API
    ├── lib/
    │   ├── cnpj.ts           # onlyDigits, maskCnpj, isValidCnpj
    │   ├── format.ts         # cep, telefone, data, moeda, booleano, fallback, endereço
    │   ├── countFields.ts    # contagem recursiva de campos preenchidos
    │   ├── debounce.ts       # debounce tipado
    │   └── api.ts            # camada de fetch + erros
    ├── hooks/
    │   └── useCnpjLookup.ts  # ciclo de vida da consulta (idle/loading/success/error)
    └── components/
        ├── CnpjForm.tsx
        ├── CnpjResult.tsx
        ├── ResultSkeleton.tsx
        ├── JsonRenderer.tsx  # renderização recursiva
        └── ui/
            ├── Button.tsx
            ├── Card.tsx
            ├── Badge.tsx
            ├── Field.tsx
            ├── Skeleton.tsx
            └── Icons.tsx     # SVGs inline (sem lib de ícones)
```

## Rodar localmente

Requer Node.js 18+.

```bash
npm install
npm run dev
```

Abra o endereço exibido (geralmente `http://localhost:5173`). O proxy do Vite resolve o CORS: as chamadas a `/api/cnpj/{cnpj}` são reescritas para `https://publica.cnpj.ws/cnpj/{cnpj}`.

Build de produção:

```bash
npm run build      # tsc (type-check) + vite build -> dist/
npm run preview    # serve o dist localmente
```

## Publicar gratuitamente na Vercel

O `vercel.json` já replica o proxy em produção (rewrite de `/api/*` para o upstream) e mantém o fallback de SPA. Não é preciso configurar nada além disso.

### Opção A — via painel (mais simples)

1. Suba o projeto para um repositório no GitHub/GitLab/Bitbucket.
2. Acesse https://vercel.com e clique em **Add New → Project**.
3. Importe o repositório. A Vercel detecta o Vite automaticamente:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy**. Em poucos segundos você recebe uma URL `*.vercel.app`.

### Opção B — via CLI

```bash
npm i -g vercel
vercel          # primeiro deploy (preview) — aceite os padrões detectados
vercel --prod   # promove para produção
```

### Observações

- A API `publica.cnpj.ws` tem **limite de requisições** no plano público (≈ 3/min por IP). O erro 429 é tratado na interface.
- Se preferir não expor o upstream via rewrite, troque por uma Serverless Function em `api/cnpj/[cnpj].ts` que faça o fetch no servidor — a interface continua chamando `/api/cnpj/{cnpj}` sem alteração.
