# Vault721

Next.js (Pages Router) app for NFT auction experiences: Firebase Realtime Database and Auth, Ant Design admin, web3.js on Ethereum networks, Stripe on the Coachella landing page, and SendGrid for the contact form API route.

## Revival notes

- Audit and migration plans: [docs/AUDIT_REPORT.md](docs/AUDIT_REPORT.md), [docs/MIGRATION_PLAN.md](docs/MIGRATION_PLAN.md), [docs/AUDIT_BRIEFING.md](docs/AUDIT_BRIEFING.md).
- Default demo network in code is **Sepolia** (chain id `11155111`). Configure RPC and contract via `.env.local` (see [.env.example](.env.example)).

## Requirements

- Node.js 18 or newer
- npm

## Setup

```bash
cp .env.example .env.local
```

Fill Firebase, Infura or `NEXT_PUBLIC_SEPOLIA_RPC_URL`, contract address, API base URL, and other values from `.env.example`. For SendGrid in production, set **`SENDGRID_API_KEY`** (server only). `NEXT_PUBLIC_SENDGRID_API` is still read as a fallback but should not be used for new deployments.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

The production build completes without a `.env.local` file: Firebase and web3 use documented placeholders until you supply real project values.

## Scripts

| Command        | Description        |
| -------------- | ------------------ |
| `npm run dev`  | Development server |
| `npm run build`| Production build   |
| `npm run start`| Production server  |
| `npm run lint` | ESLint (Next 13)   |

## License

Private project; see repository owner for terms.
