# Discovery Map

Ferramenta de discovery para times de produto. Next.js + TypeScript + Tailwind + Supabase.

## Setup local

```bash
npm install
cp .env.local.example .env.local
# edite .env.local com suas credenciais
npm run dev
```

## Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publishable Key (anon) do Supabase |
| `ACCESS_PASSWORD` | Senha de acesso ao app (nunca exposta ao client) |
| `SESSION_SECRET` | String aleatória longa para assinar o cookie de sessão |
| `NEXT_PUBLIC_PROJECT_NAME` | Nome exibido no topbar |

Gere um SESSION_SECRET com:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Deploy na Vercel

1. Suba o repositório no GitHub
2. Conecte o repo na Vercel (vercel.com/new)
3. Adicione todas as variáveis de ambiente acima nas configurações do projeto
4. Deploy automático a cada push na main

## Banco de dados (Supabase)

Execute o SQL em `supabase/schema.sql` no SQL Editor do seu projeto Supabase.

## Estrutura

```
src/
├── app/
│   ├── page.tsx          # Login
│   ├── map/page.tsx      # Mapa (protegido por middleware)
│   └── api/auth/         # Endpoint de autenticação
├── components/
│   ├── DiscoveryMap.tsx  # Orquestrador principal (estado + Supabase)
│   ├── Sidebar.tsx       # Painel esquerdo (setores)
│   ├── MainPanel.tsx     # Painel central (perguntas, descobertas, clareza)
│   ├── DiscoveriesPanel.tsx # Painel direito
│   ├── SectorModal.tsx   # Modal de criação/edição de setor
│   └── LoginForm.tsx     # Formulário de login
└── lib/
    ├── supabase.ts       # Cliente Supabase
    ├── types.ts          # Tipos TypeScript
    └── constants.ts      # Constantes de UI (tipos, status, cores)
```
