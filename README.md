# AirPool by SCCS

AirPool lets Swarthmore students find, or start, shared rides ("pools") to the airport and
other destinations. Built with Next.js (App Router), NextAuth with SCCS Keycloak, Prisma and
MariaDB.

> Status: in development, not deployed.

## Pages

| Route | What it does |
| --- | --- |
| `/` | Landing page with the most recent pools |
| `/search-pools` | Every upcoming pool, in list or grid view |
| `/create-pools` | Create a pool (requires SCCS sign-in) |
| `/profile-page` | Profile mock-up (work in progress) |

## Environment

Create a `.env` (see `.env.example`). Never commit it.

| Variable | Used by |
| --- | --- |
| `MYSQL_ROOT_PASSWORD`, `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD` | MariaDB container. Compose also builds `DATABASE_URL` from them |
| `DATABASE_URL` | Prisma, when running outside compose (`mysql://user:pass@host:3306/db`) |
| `NEXTAUTH_URL`, `NEXTAUTH_SECRET` | NextAuth |
| `KEYCLOAK_ID`, `KEYCLOAK_SECRET`, `KEYCLOAK_ISSUER` | SCCS Keycloak client |
| `INTERNAL_PORT` | Host port that `docker-compose.yml` publishes the app on |

## Development

```bash
docker compose -f docker-compose.debug.yml up   # app on :3000 with hot reload, MariaDB inside compose
```

or with a local MariaDB/MySQL:

```bash
npm ci
npx prisma migrate dev
npm run dev
```

Checks (also run in CI): `npm run lint`, `npm run build`, `npx tsc --noEmit`.

The MariaDB data directory (`./data`) is bind-mounted and git-ignored. Never commit it.

## Production (when it is deployed)

`docker compose up -d --build` builds the app into the image, waits for MariaDB to be
healthy, runs `prisma migrate deploy` and starts `next start`. MariaDB is not published on
the host.
