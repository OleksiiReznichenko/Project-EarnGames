# Earn Games

A Web3 gaming platform frontend featuring a game catalogue, NFT marketplace, tournaments, guilds, educational courses, staking, governance and an interactive 3D mystery box.

**Live demo:** https://earngames.oleksiireznichenko.com

I built the frontend of this commercial project, working on more than 200 Vue components and pages, responsive layouts, interactive interfaces and scroll-driven animations. Some of the most challenging parts were coordinating the long GSAP timelines, implementing the animated Three.js mystery box and maintaining consistency across the different sections of the application.

I've recently restored the project for my portfolio, preserving the original design and implementation while modernizing the build setup and replacing unavailable external services with local demo functionality.

## Tech stack

- Vue 3
- TypeScript
- Pinia
- Vue Router
- SCSS
- GSAP and ScrollTrigger
- Three.js
- Chart.js
- Vite
- Vitest

## Features

- Complex scroll-driven animations and pinned sections
- Interactive 3D mystery box with animated reward reveals
- Game catalogue with search, filters and reviews
- NFT marketplace with simulated purchases, offers and favorites
- Demo wallet with transaction history and staking positions
- Governance proposals and voting
- Academy with six course pages and enrolment
- Guild creation and tournament registration
- Creative Studio with interactive analytics charts
- User profiles, comments and account settings
- Shared application state with local persistence
- Responsive layouts and reduced-motion support
- Automated tests for simulated business logic

## Explore the demo

No registration is required. The application starts with a fictional account and a demo balance.

- Browse the NFT marketplace, purchase an item and explore your collection.
- Create a staking position or vote on a governance proposal.
- Open the Mystery Box and collect a Hero Ticket.
- Enrol in a course, join a tournament or create a guild.
- Explore the Creative Studio and its analytics dashboards.

All transactions, balances, rewards and wallet connections are simulated. No external APIs or real financial services are involved. Demo data is stored locally in your browser and can be restored using the **Reset demo** option.

Please use fictional information when exploring the demo.

## Running locally

Requires Node.js 22.12 or newer and Yarn Classic (1.x).

```bash
yarn install --frozen-lockfile
yarn dev
```

Open http://localhost:5173 in your browser.

To run automated tests and TypeScript checks:

```bash
yarn test
yarn type-check
```

To create and preview a production build:

```bash
yarn build
yarn preview
```

The production output is generated in `dist/`. The project is configured for deployment on Vercel and Cloudflare Pages.

## Project status

An older commercial frontend project restored with AI-assisted development. The current version is a standalone demonstration without real authentication, blockchain transactions, video playback or external APIs.

## Credits

The visual design, illustrations, typography, branding and 3D model are from the original Earn Games project and belong to their respective owners.