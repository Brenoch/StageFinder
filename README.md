# StageFinder

Plataforma web para centralizar vagas de estagio.

## Stack

- Next.js
- TypeScript
- Tailwind CSS
- API routes
- PostgreSQL schema

## MVP

- Home com busca
- Filtros por cidade, modalidade, area, stack, empresa, bolsa e data
- Cards de vagas
- Pagina detalhada
- Favoritos locais
- Login e cadastro demo
- Alertas demo
- Dashboard admin
- APIs publicas
- Schema PostgreSQL

## Rotas

- `/`
- `/jobs/[id]`
- `/favorites`
- `/login`
- `/admin`

## APIs

- `GET /api/jobs`
- `GET /api/jobs/[id]`
- `GET /api/companies`
- `GET /api/stats`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/me/favorites`
- `POST /api/favorites`
- `DELETE /api/favorites/[id]`
- `GET /api/alerts`
- `POST /api/alerts`
- `GET /api/admin/dashboard`
- `POST /api/admin/scrape/run`

## Banco

Schema em `database/schema.sql`.

## Rodar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.
