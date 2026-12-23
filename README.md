# BabyStar

BabyStar is an AI-powered business-building workspace designed to help people discover opportunities, research markets, plan projects, organize finances, and manage operations.

## Current status

This repository contains the first front-end foundation: a responsive dashboard prototype with opportunity planning, project tracking, research notes, and explicit approval gates for consequential external actions.

This is a prototype, not a deployed AI service. It does not yet connect to an AI model, store user data on a server, send messages, spend money, or run background jobs.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Product principles

- Useful before complicated: make the next business step clear.
- Human approval for spending, publishing, contacting people, and other consequential actions.
- Be transparent about research sources, uncertainty, and what has actually been completed.
- Protect credentials: never put API keys or private tokens in browser code.
- Build incrementally, test changes, and keep the user in control.

## Roadmap

1. Foundation dashboard and project workspace.
2. Secure authentication and persistent storage.
3. AI-assisted research and planning with source citations.
4. Integrations with explicit permission scopes and approval checkpoints.
5. Background automation with visible schedules, logs, and pause controls.
6. Billing, privacy controls, and production deployment.
