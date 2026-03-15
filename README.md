# ClaimFlow

ClaimFlow is a small event-driven claim processing system built as a multi-service workspace. The core flow starts in `claim-service`, publishes domain events to RabbitMQ, then lets downstream services build audit history, user notifications, and automated workflow decisions around the same claim lifecycle.

The repo includes a React dashboard, four Node.js services, Prisma schemas and migrations, plus Docker Compose for local infrastructure.

## What is in the repo

### Services

| Service | Port | Responsibility |
| --- | --- | --- |
| `claim-service` | `3001` | CRUD for claims, status changes, Swagger docs, event publishing |
| `audit-service` | `3002` | Consumes claim events and stores audit history |
| `notification-service` | `3003` | Consumes claim events and stores notifications |
| `workflow-service` | `3004` | Applies simple auto-review rules and calls `claim-service` back |
| `web` | `5173` | React dashboard for managing and reviewing claims |

### Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, React Query
- Backend: Node.js, Express, TypeScript, Prisma
- Infra: RabbitMQ, SQL Server, Docker Compose

## Architecture at a glance

1. The dashboard calls `claim-service` over HTTP.
2. `claim-service` persists claim data and publishes events to `claim.events`.
3. `audit-service` and `notification-service` consume those events and persist their own read models.
4. `workflow-service` listens to `claim.created`, evaluates the amount, and updates the claim status through `claim-service`.

Current routing keys:

- `claim.created`
- `claim.updated`
- `claim.status.updated`
- `claim.deleted`

## Project structure

```text
claimflow/
├── services/
│   ├── claim-service/
│   ├── audit-service/
│   ├── notification-service/
│   └── workflow-service/
├── web/
└── docker-compose.yml
```

## Prerequisites

- Node.js `24.14.0`
- npm
- Docker Desktop or Docker Engine

The repo includes [`.nvmrc`](./.nvmrc), so `nvm use` is the simplest way to match the expected Node version.

## Environment files

Local development env files are not committed. Copy the example file in each service before running locally:

```bash
cp services/claim-service/.env.example services/claim-service/.env
cp services/audit-service/.env.example services/audit-service/.env
cp services/notification-service/.env.example services/notification-service/.env
cp services/workflow-service/.env.example services/workflow-service/.env
```

`docker-compose.yml` uses the checked-in `.env.docker` files for container networking.

## Running the project

### Option 1: run infrastructure with Docker

```bash
docker compose up -d sqlserver rabbitmq
```

Then install dependencies and start each app in its own terminal:

```bash
cd services/claim-service && npm install && npm run prisma:generate && npm run prisma:migrate && npm run dev
cd services/audit-service && npm install && npm run prisma:generate && npm run prisma:migrate && npm run dev
cd services/notification-service && npm install && npm run prisma:generate && npm run prisma:migrate && npm run dev
cd services/workflow-service && npm install && npm run dev
cd web && npm install && npm run dev
```

### Option 2: run everything with Docker Compose

```bash
docker compose up --build
```

## Useful endpoints

- Claim API: `http://localhost:3001`
- Claim Swagger UI: `http://localhost:3001/api-docs`
- Audit API: `http://localhost:3002`
- Notification API: `http://localhost:3003`
- Workflow service: `http://localhost:3004`
- Web app: `http://localhost:5173`
- RabbitMQ management: `http://localhost:15672`

## Notes

- There is no automated test suite wired up in the current repo.
- Generated output such as `node_modules`, build artifacts, and local `.env` files are intentionally excluded from version control.
