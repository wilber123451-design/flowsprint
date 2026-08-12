# FlowSprint

FlowSprint is a responsive service site for fixed-scope web and automation
sprints. It turns a broad technical offer into two concrete packages with a
clear price, delivery window, process, and contact path.

**Live site:** https://flowsprint-pilot.empresasf0.chatgpt.site/

![FlowSprint preview](public/og.png)

## What it demonstrates

- Conversion-focused information architecture and copy
- Responsive React interface with accessible navigation and calls to action
- Fixed-price offer design: a USD 349 launch page and a USD 499 automation sprint
- Email contact flow with a prefilled project-brief subject
- Production deployment and anonymous-access verification
- Rendered-output test coverage

## Stack

- React 19 and TypeScript
- vinext and Vite
- Tailwind CSS 4
- Cloudflare-compatible deployment
- Node's built-in test runner

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Build and verify the rendered output:

```bash
npm test
```

## Related automation

The companion `flowsprint-lead-qualifier` project is an importable seven-node
n8n workflow that normalizes inbound leads, scores fit and urgency, routes
qualified prospects, and produces a structured summary without embedding any
credentials.

## Status

The public site is live and the repository contains the exact implementation
used for the deployed offer.
