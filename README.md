# cloudflare_demo

A simple TypeScript API demo built with Hono and running on Cloudflare Workers.

## Overview

This project is a minimal API sample using Cloudflare Workers and Hono. It is designed to help you quickly try local development and deployment with a lightweight setup.

## Tech Stack

- Cloudflare Workers
- Hono
- TypeScript
- Wrangler

## Main Endpoints

- `GET /`  
  Returns a plain text response.

- `GET /api/hello`  
  Returns a JSON message.

- `GET /api/users/:id`  
  Accepts the path parameter `id` and returns sample user information in JSON format.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Start local development

```bash
npm run dev
```

### 3. Deploy

```bash
npm run deploy
```

## Project Structure

```text
.
├── src/
│   └── index.ts
├── package.json
├── tsconfig.json
└── wrangler.toml
```

## Notes

- The entry point is `src/index.ts`.
- Cloudflare Workers configuration is defined in `wrangler.toml`.

## License

No license has been specified yet. Add one if needed.
