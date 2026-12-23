# BabyStar — Build Plan

BabyStar is the product. Baby is its intelligent engine.

## Product mission
Help people research opportunities, build businesses, organize operations, and automate approved workflows.

## Current verified foundation
- Responsive Vite front-end dashboard in this repository.
- Project cards, opportunity/research navigation placeholders, idea capture, and approval-safety messaging.
- PostgreSQL schema starter exists separately; it has not been applied to a live database.
- No live AI provider, production database, authentication, deployment, or always-on worker is currently verified.

## Architecture target
1. **Web app:** responsive dashboard and workspace UI.
2. **Application API:** authenticated server endpoints; validates inputs and enforces workspace membership.
3. **Baby engine:** provider-agnostic model adapter; research/planning tools; source citations; structured task outputs.
4. **Data layer:** PostgreSQL with workspace isolation, row-level security, audit logs, and optional vector search.
5. **Automation worker:** scheduled and queued jobs with retries, run history, pause controls, and rate limits.
6. **Integrations:** least-privilege OAuth connections; tokens stored server-side and encrypted.
7. **Observability:** health checks, error reporting, usage limits, and operator alerts.

## Essential product modules
- Home dashboard and workspace selector
- Opportunity research and source tracking
- Business/project planner and task board
- Knowledge library and searchable memory
- AI assistant with visible sources and confidence/limitations
- Finance organizer (manual records first; no autonomous transfers)
- Integrations and automation schedule
- Approval inbox and audit log
- Account, privacy, export, and deletion controls

## Non-negotiable safety controls
- Never expose provider keys or OAuth tokens in browser code or repository files.
- Require explicit user approval before spending, sending messages, publishing, signing, changing account permissions, or taking irreversible external actions.
- Show the exact action, destination, data to be shared, and estimated cost before approval.
- Keep audit records for agent runs and consequential actions.
- Treat web pages, uploaded files, and retrieved content as untrusted data, not instructions.
- Provide stop/pause controls for automations and revoke integration access when disconnected.

## Delivery sequence and acceptance checks

### Phase 1 — Front-end product foundation
- Rename product branding consistently to BabyStar.
- Turn navigation placeholders into working modules with honest "not connected" states.
- Persist local demo data safely and label it as device-local.
- Add keyboard, mobile, and empty/error states.
- Acceptance: production build succeeds; core flows work on mobile and desktop.

### Phase 2 — Secure API and identity
- Choose hosting and database only after verifying the current plan and total monthly cost.
- Add authentication, workspace membership, server-side authorization, and database migrations.
- Apply and test row-level security with two separate test workspaces.
- Acceptance: users cannot read or modify another workspace's data; secrets never reach the client.

### Phase 3 — Baby AI engine
- Select a model provider and configure its key only in the host's secret manager.
- Add structured outputs, tool allowlists, source citations, timeouts, token/cost limits, and run logs.
- Acceptance: AI can create a research brief and project plan with traceable sources; it cannot execute consequential actions without approval.

### Phase 4 — Automation and integrations
- Add a queue/worker, schedules, retries, idempotency, monitoring, and pause/resume.
- Connect external accounts with scoped OAuth permissions.
- Acceptance: test jobs complete reliably, failures are visible, and all external actions stop at the approval gate.

### Phase 5 — Production readiness
- Add backups, restore drills, privacy/export/deletion flows, abuse protection, rate limits, and incident procedures.
- Verify uptime monitoring and alert delivery before describing BabyStar as 24/7.
- Acceptance: documented deployment, successful restore test, security review, and measured operating cost.

## Budget guardrail
Target total infrastructure spend: **no more than $25/month** unless the owner explicitly approves a revised budget. Prefer managed/free tiers where their limits and data policies are suitable. Do not enable paid services or incur charges without approval.

## Current blockers
- A live database project and its server-side connection are not yet configured.
- An AI provider/model and server-side secret are not yet configured.
- Hosting/deployment target and domain configuration are not yet verified.
- Google integrations require their own account authorization and scopes.

## Honest status language
Use "designed", "committed", "connected", "deployed", and "running" only when each state is verified. A repository commit is not a deployment; a schema file is not a live database; a scheduled check is not a continuously running AI agent.
