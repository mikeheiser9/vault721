# Vault721 Migration Plan (Phase 2)

**Basis:** [AUDIT_REPORT.md](AUDIT_REPORT.md) and [AUDIT_BRIEFING.md](AUDIT_BRIEFING.md).  
**Constraint:** Pages Router, Firebase, Ant Design, web3.js, Stripe, SendGrid stay. No App Router, no Tailwind migration, no new state libraries.

---

## 1. Final target dependency versions

Goal: one coherent stack that installs on a clean machine, builds on Node 20 LTS, and deploys to Vercel. Prefer **minimal majors** except where security or install blockers force a jump.

| Package | Current (lock) | Target | Justification |
|---------|----------------|--------|---------------|
| `next` | 13.4.19 | **13.5.11** (or latest **13.5.x**) | Stay on Pages Router line; pick latest 13.x patch with security fixes without jumping to 14+. |
| `react` / `react-dom` | 18.2.0 | **18.2.0** or **18.3.x** | Match Next 13 peer range; avoid React 19 until Next is upgraded. |
| `eslint` | 8.6.0 | **8.57.x** | Latest ESLint 8; pairs with `eslint-config-next` below. |
| `eslint-config-next` | 12.0.7 | **13.5.11** (same minor as `next`) | Fixes mismatch with Next 13; aligns `@next/eslint-plugin-next`. |
| `web3` | 4.1.1 | **^4.16.0** | Stay on v4 API; pick current 4.x for fixes. |
| `firebase` | 9.23.0 | **9.23.0** (keep) | Already modular v9; major 10+ is a separate project. |
| `antd` | 4.24.13 | **^4.24.16** (or latest 4.x) | Stay on v4; patch only. |
| `axios` | 0.25.0 | **^1.7.x** | App direct dependency; modern branch; reconcile SendGrid nested axios separately. |
| `@sendgrid/mail` | 7.7.0 | **^8.1.x** | Supported release line; migrate in same PR as server-only key. |
| `@stripe/stripe-js` / `@stripe/react-stripe-js` | 1.54.x / 1.16.x | **Stripe docs pairing for 2026** (e.g. stripe-js 4.x + react-stripe-js 3.x, or both 2.x/3.x per official matrix) | One PR: bump both, test `pages/coachella-vault721.js`. |
| `@metamask/detect-provider` | 1.2.0 | **^2.0.0** | Small API surface; verify `detectEthereumProvider` still default export. |
| `gsap` | file tarball | **`gsap@^3.12`** (npm public) | Removes install blocker and licensing conflict for public repo. |
| `react-quill` | 0.0.2 | **`react-quill@^2.0.0`** (first choice) | Maintained Quill 2 path; see Section 3. If SSR issues persist, fallback: `react-quill-new` or plain `textarea` for admin-only. |
| `moment` | 2.29.4 | **Remove**; add **`dayjs@^1.11.x`** | Briefing requirement; smaller bundle. |
| `next-images` | 1.8.5 | **Remove** unless properly composed | Fix `next.config.js` first; use `next/image` or static `/public` where possible. |
| `lodash` | 4.17.21 | **Keep** | Optional later: `lodash-es` + tree-shaking (out of scope for minimal revival). |
| `mime`, `bcryptjs`, `react-burger-menu` | current | **Patch bumps** if advisories | No change unless npm audit demands. |

After edits: delete `package-lock.json` only if regenerating cleanly is acceptable; otherwise `npm install` and commit updated lockfile.

---

## 2. GSAP (`gsap-bonus.tgz`) handling

**Default (per briefing):** Remove paid Club dependency.

1. Change `package.json` from `file:gsap-bonus.tgz` to `"gsap": "^3.12.7"` (or current stable 3.x).
2. Remove Club-only plugins: **DrawSVGPlugin**, **InertiaPlugin**, **ScrambleTextPlugin**. Treat **Draggable** / **Inertia** as paid-tier features unless confirmed available on your chosen public `gsap` build; if not, replace carousels (`InfoSlider`, `InfoSliderCoachella`) with CSS scroll-snap or a tiny vanilla touch handler.
3. **ScrollTrigger** is available on public `gsap` npm; re-register as today after confirming imports (`gsap/ScrollTrigger`).
4. For each former Club effect:
   - **DrawSVG:** Replace with CSS `stroke-dasharray` / `stroke-dashoffset` animations or static art.
   - **ScrambleText:** Replace with simple opacity or character-split CSS animation, or drop effect.
   - **Inertia:** Reduce to `Draggable` without inertia, or CSS scroll-snap on carousels (`InfoSlider`, `InfoSliderCoachella`).
5. Set [next.config.js](../next.config.js) `transpilePackages: ['gsap']` (valid Next 13 key) if bundler complains.
6. Delete any local `gsap-bonus.tgz` from disk; ensure it is **gitignored** if ever present locally.

---

## 3. `react-quill@^0.0.2` resolution

**Primary path:** `react-quill@2.0.0` + `quill` peer (install `quill` explicitly).

- Keep `dynamic(() => import('react-quill'), { ssr: false })` in admin forms.
- Import Quill CSS in those components or `_app.js` (e.g. `quill/dist/quill.snow.css`).
- Smoke test: Event, NFT, Past Event, RSVP admin forms (create and edit).
- **Fallback:** If Quill 2 + Next 13 webpack still breaks: try `react-quill-new`, or swap admin bodies to **simple Markdown** (`react-markdown`) or plain `Input.TextArea` for portfolio demo scope.

---

## 4. `moment` to `dayjs`

1. Add `dayjs` and plugins: `customParseFormat`, `utc` (only if you store UTC strings).
2. File-by-file replacement ([AUDIT_REPORT.md](AUDIT_REPORT.md) Section 1.6 lists targets):

| moment usage | dayjs mapping |
|--------------|---------------|
| `moment(x, 'YYYY-MM-DD HH:mm:ss')` | `dayjs(x, 'YYYY-MM-DD HH:mm:ss')` with `customParseFormat` |
| `moment(x, 'DD-MM-YYYY')` | `dayjs(x, 'DD-MM-YYYY')` |
| `moment(a).isAfter(moment(b).format())` | Normalize: compare `dayjs(a)` to `dayjs()` or `dayjs(b)` without string round-trip |
| `moment(values.event_date).valueOf()` | `dayjs(values.event_date).valueOf()` |
| `moment(timestamp).format(...)` in bid feed | `dayjs.unix(ts)` or `dayjs(ts * 1000)` depending on whether seconds or ms |

3. Remove `moment` from `package.json` when grep is clean.
4. Leave [components/AuctionTimer.js](../components/AuctionTimer.js) commented or rewrite with `dayjs` if product wants timer back.

---

## 5. Sepolia network configuration

| Setting | Value |
|---------|--------|
| Chain ID | **11155111** (decimal); hex `0xaa36a7` |
| Network name (MetaMask) | `Sepolia` |
| RPC (Infura) | `https://sepolia.infura.io/v3/${INFURA_PROJECT_ID}` |
| RPC (Alchemy) | `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}` |

**Recommendation:** Use **one** provider in production demo (Infura or Alchemy). Put project ID or key in **server-safe** env if only used by API routes; for client-side `web3` HTTP fallback in [ethereum/web3.js](../ethereum/web3.js), `NEXT_PUBLIC_INFURA_PROJECT_ID` remains acceptable for a public demo (rate limits apply).

**Block explorer:**

- Base URL: `https://sepolia.etherscan.io`
- Tx path: `https://sepolia.etherscan.io/tx/` + hash (set `NEXT_PUBLIC_ETHERSCAN_TX_HASH_URL` accordingly).

**Code changes:**

- [ethereum/web3.js](../ethereum/web3.js): branch `ENV.ETH_NETWORK_CODE === 11155111` to Sepolia Infura/Alchemy URL; remove dead Rinkeby URLs or keep behind comment for history.
- [constants/index.js](../constants/index.js): map `11155111` to `https://sepolia.etherscan.io` in `URL_LINKS.ETHERSCAN`.
- [components/ButtonMetaMask.js](../components/ButtonMetaMask.js): wallet status must use **`ENV.ETH_NETWORK_CODE`** (not literal `1`); normalize `chainId` type before compare.
- [pages/nft/[contractAddress]/[id].js](../pages/nft/[contractAddress]/[id].js): replace hardcoded mainnet Etherscan link with `URL_LINKS.ETHERSCAN` or env-built token URL; strip stray space in `href`.

**README faucet documentation (for users):**

- Official: `https://ethereum.org/en/developers/docs/networks/#sepolia` (faucet links maintained there).
- Alchemy Sepolia faucet (account required).
- Infura Sepolia faucet if available in their dashboard.
- Google Cloud / other faucets: list one primary to avoid link rot.

---

## 6. Smart contract redeployment

**Fact:** No Solidity in repo; ABI in [blockChainAssets/abis/vault721.js](../blockChainAssets/abis/vault721.js) describes behavior.

**Options:**

1. **If original source exists elsewhere:** Import into `contracts/`, compile with **Solidity 0.8.20+** (or match verified version if known from old deployment), deploy with **Hardhat** or **Foundry**, verify on Sepolia Etherscan, set `NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS`.
2. **If source is lost:** Reconstruct minimal contract from ABI (risky) or deploy a **stub** contract implementing the same external interface for demo only (document limitations). Prefer recovering verified source from old Rinkeby Etherscan export if contract address is known.
3. **Tooling:** Hardhat 2.x with `@nomicfoundation/hardhat-toolbox`, Node 20, `.env` with `SEPOLIA_RPC_URL` and `PRIVATE_KEY` (never commit). Foundry alternative: `forge create` with same env pattern.
4. **Frontend wiring:** Only `NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS` (and chain code env) change for read-only paths; admin flows also need `NEXT_PUBLIC_ADMIN_WALLET` funded with Sepolia ETH.

---

## 7. Environment variable inventory

### Server-only (never `NEXT_PUBLIC_`)

| Variable | Purpose |
|----------|---------|
| `SENDGRID_API_KEY` | SendGrid API (replace `NEXT_PUBLIC_SENDGRID_API` in [pages/api/sendEmail.js](../pages/api/sendEmail.js)) |

Optional server-only if you proxy OpenSea later:

| Variable | Purpose |
|----------|---------|
| `OPENSEA_API_KEY` | If API routes proxy OpenSea |

### Browser-exposed (`NEXT_PUBLIC_*`)

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_ETH_NETWORK_CODE` | `11155111` for Sepolia |
| `NEXT_PUBLIC_ETH_NETWORK_NAME` | Display or MetaMask (e.g. `Sepolia`) |
| `NEXT_PUBLIC_INFURA_PROJECT_ID` | Infura project id for RPC URL construction |
| `NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS` | Vault721 contract |
| `NEXT_PUBLIC_ETHERSCAN_TX_HASH_URL` | Prefix for tx links, e.g. `https://sepolia.etherscan.io/tx/` |
| `NEXT_PUBLIC_ADMIN_WALLET` | Admin address for on-chain calls (public by nature) |
| `NEXT_PUBLIC_API_URL` | Backend / Firebase HTTP facade if applicable |
| `NEXT_PUBLIC_APP_DOMAIN_NAME` | MetaMask dapp link host |
| `NEXT_PUBLIC_STRIPE_PUBLIC_KEY` | Stripe publishable key |
| `NEXT_PUBLIC_OPENSEA_URL` | OpenSea API base (if still used client-side) |
| `NEXT_PUBLIC_OPENSEA_X_API_KEY` | Prefer removing from client; see audit |
| Firebase `NEXT_PUBLIC_*` keys | As in [firebase.js](../firebase.js) |

### Build-time

All of the above can be inlined at build on Vercel if prefixed with `NEXT_PUBLIC_`. Server-only vars are available in API routes at runtime without `NEXT_PUBLIC_`.

**Deliverable:** Root `.env.example` listing every name with placeholder and one-line comment (no real secrets).

---

## 8. Vercel deployment checklist

| Item | Recommendation |
|------|----------------|
| **Node** | **20.x** LTS in Project Settings, or `engines` in [package.json](../package.json). |
| **Install** | Default `npm install` (no custom unless monorepo). |
| **Build** | `npm run build` (default `next build`). |
| **Output** | Next 13 default (no static export unless explicitly desired). |
| **Env vars** | Copy from `.env.example`; set `SENDGRID_API_KEY` in Vercel server env only. |
| **Gotchas** | No `gsap-bonus.tgz`; Firebase keys must match project; Sepolia RPC rate limits; `NEXT_PUBLIC_ADMIN_WALLET` must have Sepolia ETH for admin txs; image domains: if using `next/image`, configure `images.domains` or `remotePatterns` for `NEXT_PUBLIC_API_URL` host. |

---

## 9. README rewrite outline

1. **Title and one-liner:** Vault721, live NFT auction tooling (2021-era stack, revived for demo).
2. **Live demo:** Link to Vercel production or preview.
3. **Screenshots:** Landing, wallet connect, auction or NFT detail, admin login (blur sensitive data).
4. **Stack:** Next.js 13 Pages, Firebase RTDB + Auth, Ant Design, web3.js, Stripe (Coachella page), SendGrid.
5. **Local setup:** Node version, `npm install`, copy `.env.example` to `.env.local`, fill variables.
6. **Environment table:** Same grouping as Section 7.
7. **Sepolia:** Chain id, how to get test ETH (faucet links), how to point MetaMask.
8. **Contract:** Where ABI lives, how to deploy or connect existing Sepolia deployment, `NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS`.
9. **Limitations:** Portfolio demo, not production auction service; no mainnet funds.
10. **Tone:** Direct engineer voice; avoid filler vocabulary per briefing.

---

## 10. Phase 3 ordered task list (PR-sized)

Each task: branch, change, `npm install`, `npm run build`, note result.

1. **Config fix:** Repair [next.config.js](../next.config.js) (single export, `transpilePackages`, remove dead `withImages` or compose correctly); add `engines` to `package.json`.
2. **Lint alignment:** Bump `eslint-config-next` and `eslint` to match Next 13.5.x; fix any new lint noise in touched files only.
3. **GSAP:** Replace tarball dep with npm `gsap`; strip or replace Club plugins; verify landing pages load.
4. **React Quill:** Bump to 2.x + `quill`; CSS imports; test admin forms.
5. **Dayjs:** Replace `moment` across listed files; remove `moment` dependency.
6. **Sepolia:** Update `ethereum/web3.js`, `constants/index.js`, env examples; fix NFT page explorer link; add `wallet_addEthereumChain` params for Sepolia if missing (chain name, RPC, explorer) in MetaMask helpers.
7. **Wallet UX:** Fix `ButtonMetaMask.js` connected state and `chainId` handling; fix `!accounts.length` expression; rename `PlaceBidModal .js` and fix import.
8. **SendGrid:** Rename env to server-only; update API route; document rotation.
9. **Dependencies:** Bump `web3`, `@metamask/detect-provider`, `axios`, `@sendgrid/mail` as agreed; run `npm audit fix` where safe.
10. **Stripe (optional batch):** Coordinated `@stripe/*` bump + Coachella page test.
11. **Polish:** Favicon and OG meta absolute URLs in `_app.js`; OpenSea key strategy (document or proxy).
12. **`.env.example` + README:** Add example env file; rewrite README per Section 9.
13. **Contract (if applicable):** New repo `contracts/` or separate branch with Hardhat deploy script and README section update.

---

## Artifact locations

Phase 1 and Phase 2 documents live under **`docs/`** (`AUDIT_REPORT.md`, `MIGRATION_PLAN.md`, `AUDIT_BRIEFING.md`) so the repo root stays for application code. Update README links to point here if you mention the audit.

---

*End of Phase 2 migration plan. Await review before Phase 3 execution.*
