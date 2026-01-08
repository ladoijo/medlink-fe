# Medlink Frontend

Frontend built with React and Vite. You can run it locally with pnpm or with Docker/Compose for a production-style build.

## Requirements
- Without Docker: Node.js 22.x, `pnpm` (via `corepack enable`).
- With Docker: Docker Engine and Docker Compose plugin.

## Running without Docker
1. Enable pnpm if needed: `corepack enable`.
2. Install dependencies: `pnpm install`.
3. Start the dev server: `pnpm dev` (serves on http://localhost:5173 by default).
4. Production build/preview: `pnpm build` then `pnpm preview`.

## Running with Docker/Compose
The Dockerfile builds the production bundle and serves it with Nginx.
1. Build and start: `docker compose up --build -d`.
2. The compose file publishes port 5173; reach the app at http://localhost:5173.
   - The container listens on port 5173 (Nginx). Adjust the `ports` mapping if you prefer a different host port.
3. Stop and remove containers: `docker compose down`.
