# Vault721 Audit and Revival Briefing

## Context

Vault721 is a Next.js application I built in 2021–2022 for live, in-person NFT auctions at galleries and physical events. It has not been touched since. The repository is `mikeheiser9/vault721`. I want to revive it as a working public portfolio demo on my GitHub profile, deployed to Vercel and connected to an Ethereum testnet.

The goal is **not a rewrite**. The goal is the minimum set of changes required to:

1. Get the app installing, building, and running cleanly on current Node.js LTS.
2. Update outdated, broken, or deprecated dependencies to versions that actually work together.
3. Replace any dead Ethereum testnet references with Sepolia.
4. Make it deployable to Vercel from a fresh clone with documented environment variables.
5. Produce a polished README that positions this as a portfolio piece.

Treat the original architecture (Next.js pages router, Firebase, Ant Design, web3.js, Stripe, SendGrid) as a constraint. Do not migrate to App Router, do not swap Firebase for Supabase, do not swap web3.js for viem unless something is actually broken. Preserve the project's identity as a 2021-era Next.js + web3.js dApp that has been carefully maintained.

## Workflow

This is a **plan-first** engagement. You will work in three phases and stop after each phase for my review.

### Phase 1: Audit

Read every file in the repository. Produce a written audit report covering:

1. **Dependency health**
   - Each package in `package.json`, its current installed version, the latest stable version, and a recommendation (keep, patch, minor bump, major bump, replace, remove).
   - Specifically flag: `gsap-bonus.tgz` (paid GSAP Club plugin shipped as a local tarball — cannot be installed on Vercel or any public clone), `react-quill@^0.0.2` (almost certainly a malformed version specifier), `moment` (deprecated upstream), `web3@4.x` (verify the v4 API is actually being used correctly, since v4 was a breaking rewrite from v1).
   - Identify any peer dependency conflicts.

2. **Ethereum integration**
   - Locate every reference to a chain ID, network name, RPC URL, or block explorer in the codebase.
   - Identify which testnet the original code targeted (Rinkeby, Ropsten, Kovan, Goerli, or otherwise).
   - Identify any smart contract source files in `ethereum/` or `blockChainAssets/`. Report the Solidity version, what the contract does, and whether it would compile against current Hardhat or Foundry tooling.
   - Identify the wallet connection flow (MetaMask only, WalletConnect, etc.).

3. **Secrets and environment**
   - List every place an API key, private key, RPC URL, Firebase config, Stripe key, or SendGrid key is referenced.
   - Flag anything hardcoded that should be in environment variables.
   - Flag any committed secrets that need to be rotated.

4. **Build and runtime risks**
   - `next.config.js` review: image domains, experimental flags, anything that breaks on Next 13.4+.
   - SSR vs client-side issues with web3, Firebase, and any browser-only libraries.
   - Node version assumptions in scripts.

5. **Code quality flags**
   - Dead code, commented-out blocks, unused files.
   - Obvious bugs spotted during the read-through.
   - Anything that would embarrass me if a senior engineer audited the public repo.

Output the audit as `docs/AUDIT_REPORT.md` (project docs directory). Stop and wait for review.

### Phase 2: Migration plan

Based on the audit, produce a written plan as `docs/MIGRATION_PLAN.md`. The plan must include:

1. Final target versions for every dependency, with justification for any major bump.
2. Specific handling for `gsap-bonus.tgz`: either replace with the free `gsap` package on npm and remove paid plugins from the codebase, or document the paid plugin behavior and gate it behind a setup step. Default to removing paid plugins.
3. Resolution for `react-quill@^0.0.2`. Investigate whether `react-quill@2.0.0`, `react-quill-new`, or a different rich text editor is the correct path given Next.js 13 SSR constraints.
4. Migration path from `moment` to `dayjs` with locale and format mapping.
5. Network configuration plan for Sepolia: chain ID 11155111, recommended RPC provider (Alchemy or Infura), recommended block explorer URLs, recommended faucet documentation for the README.
6. Smart contract redeployment plan if a contract exists. Include compiler version, deployment script approach, and how the deployed contract address will be wired into the frontend via environment variables.
7. Environment variable inventory: every variable the app needs at build time and runtime, grouped by `NEXT_PUBLIC_*` (browser-safe) and server-only.
8. Vercel deployment checklist: build command, install command, Node version, env var configuration, and any Vercel-specific gotchas for this stack.
9. README rewrite outline: what sections, what tone, what screenshots or demo links to include.
10. An ordered task list for Phase 3 with each task scoped to a single PR-sized change.

Stop and wait for review.

### Phase 3: Execution

Execute the approved plan one task at a time. For each task:

- Make the change.
- Run `npm install` and `npm run build` to verify nothing broke.
- Report the result before moving to the next task.

## Constraints

- Do not introduce new frameworks (no Tailwind migration, no App Router, no state management library).
- Do not delete the existing styling system. If CSS modules or global CSS exist, keep them.
- Do not commit any `.env` files or secrets. Update `.gitignore` if needed.
- Do not include any hardcoded paths specific to my machine.
- Coding rules and lint rules belong in `.cursorrules` and `.eslintrc.json`. Do not paste rules into this briefing or into commit messages.
- Use formal commit messages. No emojis, no em dashes.
- When updating the README, avoid AI-tell phrases (no "delve", "elevate", "robust", "comprehensive", etc.). Write it like an engineer documenting a project.

## Out of scope

- Adding new features to the auction flow.
- Rebuilding the UI.
- Adding tests where none exist (note testing gaps in the audit, but do not write tests in Phase 3 unless I approve).
- Mainnet deployment or anything involving real funds.

## Deliverables at the end of Phase 3

1. A green `npm run build` from a fresh clone with documented `.env.example`.
2. A successful Vercel preview deployment.
3. A working end-to-end demo flow against Sepolia: connect wallet, view an auction, place a bid (or whatever the original happy path was).
4. A rewritten `README.md` with: project description, screenshots, live demo link, tech stack, local setup steps, environment variable list, Sepolia faucet links, and contract deployment instructions.
5. `docs/AUDIT_REPORT.md` and `docs/MIGRATION_PLAN.md` retained in the repo as artifacts of the revival effort.

Begin Phase 1 now.
