# Vault721 Phase 1 Audit Report

**Date:** 2026-04-27  
**Location:** This file lives under `docs/` with the other revival artifacts.  
**Scope:** Repository read-through and static analysis per [AUDIT_BRIEFING.md](AUDIT_BRIEFING.md).  
**Note:** `node_modules` was not present locally; `npm install` / `npm ls` were not executed. Peer dependency resolution should be confirmed after a clean install.

---

## 1. Dependency health

### 1.1 Inventory methodology

- Declared versions: [package.json](../package.json).  
- Installed versions: [package-lock.json](../package-lock.json) (`lockfileVersion: 3`).  
- **Latest stable** column: `npm view <pkg> version` on 2026-04-27 (registry `https://registry.npmjs.org`).

### 1.2 Direct dependencies

| Package | Declared | Installed (lock) | Latest (npm, 2026-04-27) | Recommendation |
|--------|----------|------------------|---------------------------|----------------|
| `@metamask/detect-provider` | ^1.2.0 | 1.2.0 | 2.0.0 | **Minor/major bump** when touching wallet code; verify MetaMask API compatibility. |
| `@sendgrid/mail` | ^7.7.0 | 7.7.0 | 8.1.6 | **Major bump** in a dedicated change; align with server-only API key (see Section 3). |
| `@stripe/react-stripe-js` | ^1.7.0 | 1.16.5 | 6.2.0 | **Major bump** with `@stripe/stripe-js`; test Coachella checkout page. |
| `@stripe/stripe-js` | ^1.25.0 | 1.54.2 | 9.3.1 | **Major bump** (keep in sync with React Stripe). |
| `antd` | ^4.18.5 | 4.24.13 | 6.3.7 | **Keep on v4** for revival scope; v6 is a large UI migration. **Patch** within v4 if security advisories apply. |
| `axios` | ^0.25.0 | 0.25.0 | 1.15.2 | **Major bump** (0.x to 1.x); resolve breaking changes and transitive use by `@sendgrid/client` (nested 0.26.1). |
| `bcryptjs` | ^2.4.3 | 2.4.3 | 3.0.3 | **Major bump** optional; verify API if upgraded. |
| `firebase` | ^9.6.3 | 9.23.0 | 12.12.1 | **Keep v9** initially; modular SDK already in use. Plan **major** upgrade separately (auth/database API shifts). |
| `gsap` | `file:gsap-bonus.tgz` | 3.11.0 (file) | 3.15.0 (npm) | **Replace:** see Section 1.4. Tarball **not tracked** in this workspace; `npm install` fails on any clone without the file. |
| `lodash` | ^4.17.21 | 4.17.21 | 4.17.21 | **Keep**; consider **remove** unused imports per-file over time. |
| `mime` | ^3.0.0 | 3.0.0 | 4.1.0 | **Major bump** only if needed; grep for actual usage. |
| `moment` | ^2.29.1 | 2.29.4 | 2.30.1 | **Replace** with `dayjs` per briefing; upstream maintenance mode. |
| `next` | ^13.4.19 | 13.4.19 | 16.2.4 | **Keep Next 13.x** for minimal revival; **patch** 13.x if security fixes. Treat jump to 14+ as separate program. |
| `next-images` | ^1.8.4 | 1.8.5 | 1.8.5 | **Remove or fix** wiring: [next.config.js](../next.config.js) overwrites `module.exports` so this package may be inert (Section 4). Prefer Next built-in images when fixing config. |
| `react` | ^18.2.0 | 18.2.0 | 19.2.5 | **Keep** 18.x with Next 13 unless upgrading Next. |
| `react-burger-menu` | ^3.0.6 | 3.0.9 | 3.1.0 | **Patch/minor** as needed. |
| `react-dom` | ^18.2.0 | 18.2.0 | 19.2.5 | Match `react`. |
| `react-quill` | ^0.0.2 | 0.0.2 | 2.0.0 | **Replace:** see Section 1.5. |
| `web3` | ^4.1.1 | 4.1.1 | 4.16.0 | **Minor/patch** within v4 after smoke testing; verify `Contract` / `utils` usage (Section 2). |

### 1.3 DevDependencies

| Package | Declared | Installed | Latest | Recommendation |
|---------|----------|------------|--------|----------------|
| `eslint` | 8.6.0 | 8.6.0 | 10.2.1 | **Patch** to latest 8.x or 9.x compatible with eslint-config-next choice. |
| `eslint-config-next` | 12.0.7 | 12.0.7 | 16.2.4 | **Replace** with version matching Next (e.g. `13.4.19` line uses `@next/eslint-plugin-next@13.x`). Current pairing is a **peer/architecture mismatch**. |

### 1.4 `gsap-bonus.tgz` (briefing flag)

- **Problem:** [package.json](../package.json) pins `gsap` to `file:gsap-bonus.tgz`. The tarball is **not** in the repository tree (only referenced in lockfile). Vercel and public GitHub clones **cannot** install without a proprietary artifact.
- **Lockfile:** `node_modules/gsap` resolves to `file:gsap-bonus.tgz` with Club GreenSock license metadata.
- **Club-only plugins in use** (require paid Club build or replacement):

| Plugin | Files (representative) |
|--------|-------------------------|
| `DrawSVGPlugin` | `components/VtwoHero.js`, `VtwoLabs.js`, `VtwoProductions.js`, `VtwoContact.js`, `WelcomeScreen.js` |
| `InertiaPlugin` | `components/InfoSlider.js`, `InfoSliderCoachella.js` |
| `ScrambleTextPlugin` | `components/LpWelcome.js`, `VoneWelcome.js`, `WelcomeScreen.js` |
| `Draggable` | `components/InfoSlider.js`, `InfoSliderCoachella.js` |
| `ScrollTrigger` | Many landing/marketing components (e.g. `LpStayUpdated.js`, `LpFeatured.js`, `VonePastEvents.js`, `VtwoHero.js`, …) |

**Recommendation:** Switch to public `gsap` on npm and **remove or reimplement** Club-only animations (CSS, reduced motion, or smaller free motion patterns) per briefing default.

### 1.5 `react-quill@^0.0.2` (briefing flag)

- **Installed:** `0.0.2` from registry (depends on legacy `quilljs@^0.18.1`). This is not a normal semver line for current Quill ecosystems.
- **Usage:** Dynamically imported in admin forms: `components/admin/event/EventForm.js`, `components/admin/nft/NftForm.js`, `components/admin/pastEvent/PastEventForm.js`, `components/admin/rsvpEvent/RsvpForm.js`.
- **Recommendation:** Evaluate **`react-quill@2.x`** or **`react-quill-new`** with Quill 2.x, `ssr: false` in `dynamic()`, and CSS import strategy for Next 13 pages router. Treat as **replace** in Phase 2.

### 1.6 `moment` (briefing flag)

| File | Usage summary |
|------|-----------------|
| `pages/admin/event/add/index.js`, `edit/[id].js` | Parsing/formatting auction timestamps |
| `pages/admin/nft/edit/[id].js` | Auction window |
| `pages/admin/past-events/add/index.js`, `edit/[id].js` | Event dates |
| `pages/nft/[contractAddress]/[id].js`, `pages/nft-bundle/[id].js` | Auction start vs now |
| `components/AuctionBidFeed.js` | Bid timestamp display |
| `src/utils/helper.js` | Auction state timing |
| `components/AuctionTimer.js` | **Commented out** (dead) |

**Recommendation:** **Replace** with `dayjs` + plugins (`customParseFormat`, `utc` if needed); map `YYYY-MM-DD HH:mm:ss` and `DD-MM-YYYY` formats explicitly.

### 1.7 `web3@4.x` (briefing flag)

- **Installed:** `web3@4.1.1`.
- **Usage:** `new Web3(window.ethereum)` / provider URL in MetaMask flows; `new web3js.eth.Contract(abi, address)` in NFT pages and `bundleApproveHelper.js`; `utils` for hex/wei conversions.
- **Assessment:** Patterns match **web3.js v4** style (`web3.eth.Contract`, `web3.utils`). No obvious v1-era `web3.eth.contract` lowercase usage found.
- **Recommendation:** **Patch/minor** upgrade within v4 after install + build; read v4 changelog for `Contract` return types and error objects.

### 1.8 Peer dependency conflicts (expected)

- `eslint-config-next@12` pulls `@next/eslint-plugin-next@12.0.7` while the app uses **`next@13.4.19`**. Lint rules and core framework are **one major version apart**.
- `next-images@1.8.5` declares peer `webpack@^4 || ^5`; Next 13 ships compatible webpack, but the package is likely **unused** due to config overwrite (Section 4).
- Full peer tree: run `npm install && npm ls` in Phase 2 or Phase 3.

---

## 2. Ethereum integration

### 2.1 Original testnet and chain configuration

- **Target testnet in code:** **Rinkeby (chain ID 4)** — Infura URL and Etherscan base URL are keyed off `ENV.ETH_NETWORK_CODE === 4`.
- **References:**

| Location | What |
|----------|------|
| [ethereum/web3.js](../ethereum/web3.js) | `mainnet.infura.io` if code `1`; `rinkeby.infura.io` if code `4`; else throws. **No Sepolia branch.** |
| [constants/index.js](../constants/index.js) | `ENV` from `NEXT_PUBLIC_ETH_NETWORK_CODE`, `NEXT_PUBLIC_ETH_NETWORK_NAME`, `NEXT_PUBLIC_INFURA_PROJECT_ID`. `URL_LINKS.ETHERSCAN`: mainnet vs `rinkeby.etherscan.io`. |
| `components/ButtonMetaMask.js`, `components/admin/Header.js` | `wallet_switchEthereumChain` with `chainId: web3.utils.numberToHex(ENV.ETH_NETWORK_CODE)`. |

### 2.2 Other on-chain / explorer references

- [pages/nft/[contractAddress]/[id].js](../pages/nft/[contractAddress]/[id].js) line ~487: **Hardcoded** `https://etherscan.io/token/...` (mainnet) in anchor `href`, with a leading space inside the template string (` ` before `https`). Ignores testnet explorer configuration.
- `NEXT_PUBLIC_ETHERSCAN_TX_HASH_URL` used in admin approve NFT page for transaction links (env-driven; good pattern).

### 2.3 Smart contract source and ABI

- **No `.sol` files** in the repository.
- **Artifacts:** JavaScript ABI exports:
  - [blockChainAssets/abis/vault721.js](../blockChainAssets/abis/vault721.js) (and `abi1/` variants / `dist/vault721.dev.js`)
  - [blockChainAssets/abis/standardErc721.js](../blockChainAssets/abis/standardErc721.js)
  - `blockChainAssets/abi1/erc721.js`, `erc1155.js`
- **Inferred Vault721 behavior (from ABI):** Ownable pattern; `vaultItemData(string)` view returning NFT contract, owner, token id, price, bidder, bidder price, commission, sold; mutators `setVaultData`, `setVaultBidder`, `setLevelUpFee`; `claimERC721`, `claimERC1155` (payable); `withdraw`.
- **Solidity version / Hardhat / Foundry:** **Unknown** without source. Phase 2 should assume **recompile from recovered source** or redeploy from a new minimal contract if source is lost; wire address via `NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS`.

### 2.4 Wallet connection flow

- **MetaMask-only** pattern: `@metamask/detect-provider`, `window.ethereum`, `wallet_switchEthereumChain`. No WalletConnect or Coinbase SDK in dependencies.
- [src/utils/helper/isConnectedMetamask.js](../src/utils/helper/isConnectedMetamask.js): reconnect / chain check helper used from `_app.js`.

### 2.5 Notable bugs (Ethereum UX)

1. **`ButtonMetaMask.js` (lines 161–166):** Wallet label uses `web3.utils.hexToNumber(props.chainId) !== 1` to decide between `"Connect Wallet"` and `"Connected"`. That is **hardcoded to Ethereum mainnet (1)**. For Sepolia (`11155111`) or any testnet, a connected wallet still shows **"Connect Wallet"** even when `ENV.ETH_NETWORK_CODE` matches. Should compare to **`ENV.ETH_NETWORK_CODE`** (and normalize whether `chainId` is number or hex string before calling `hexToNumber`).
2. **`chainId` / `hexToNumber`:** Parent [pages/_app.js](../pages/_app.js) initializes `chainId` as **number** `1`. Passing a number into `hexToNumber` is fragile; prefer a single representation (number) end-to-end.

---

## 3. Secrets and environment

### 3.1 Critical misconfiguration

| Issue | Location | Risk |
|-------|----------|------|
| SendGrid API key exposed as **`NEXT_PUBLIC_SENDGRID_API`** | [pages/api/sendEmail.js](../pages/api/sendEmail.js) | **Any client bundle can leak the key.** Must be **server-only** (e.g. `SENDGRID_API_KEY`) with no `NEXT_PUBLIC_` prefix. **Rotate** the key after any period of public exposure. |

### 3.2 Environment variable inventory

**Ethereum / chain (currently all `NEXT_PUBLIC_` — browser visible)**

| Variable | Used in |
|----------|---------|
| `NEXT_PUBLIC_ETH_NETWORK_CODE` | [constants/index.js](../constants/index.js) |
| `NEXT_PUBLIC_ETH_NETWORK_NAME` | [constants/index.js](../constants/index.js) only (exported on `ENV` but **no other references** found; dead for UI unless added later) |
| `NEXT_PUBLIC_INFURA_PROJECT_ID` | `constants/index.js`, [ethereum/web3.js](../ethereum/web3.js) |
| `NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS` | NFT pages, bundle helpers, admin approve |
| `NEXT_PUBLIC_ETHERSCAN_TX_HASH_URL` | Admin approve NFT |
| `NEXT_PUBLIC_ADMIN_WALLET` | Admin approve NFT (also used as `from` on contract calls) |

**Backend URL / app**

| Variable | Used in |
|----------|---------|
| `NEXT_PUBLIC_API_URL` | Services under `src/services/`, image URLs in pages/components |
| `NEXT_PUBLIC_APP_DOMAIN_NAME` | MetaMask deep links, bundle page |

**Firebase (all public config keys — normal for client SDK)**

| Variable | File |
|----------|------|
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_AUTH_DOMAIN`, `NEXT_PUBLIC_DATABASE_URL`, `NEXT_PUBLIC_PROJECT_ID`, `NEXT_PUBLIC_STORAGE_BUCKET`, `NEXT_PUBLIC_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_APP_ID`, `NEXT_PUBLIC_MEASUREMENT_ID` | [firebase.js](../firebase.js) |

**Stripe / OpenSea**

| Variable | Used in |
|----------|---------|
| `NEXT_PUBLIC_STRIPE_PUBLIC_KEY` | [pages/coachella-vault721.js](../pages/coachella-vault721.js) |
| `NEXT_PUBLIC_OPENSEA_URL`, `NEXT_PUBLIC_OPENSEA_X_API_KEY` | [src/utils/helper.js](../src/utils/helper.js), admin NFT add |

**Note:** OpenSea API key as `NEXT_PUBLIC_*` exposes it to the browser. Prefer server-side proxy or server-only env if policy requires hiding it.

### 3.3 Hardcoded non-secret values

- [pages/api/sendEmail.js](../pages/api/sendEmail.js): `to` / `from` fixed as `mike@vault721.io` — product choice; consider env for deployment flexibility.

### 3.4 Git hygiene

- [.gitignore](../.gitignore) includes `.env*` variants; **good**. No `.env` committed in tree reviewed.
- **Rotate** SendGrid and any keys ever committed historically (outside this audit’s file read).

---

## 4. Build and runtime risks

### 4.1 `next.config.js`

```javascript
const withImages = require('next-images');
module.exports = withImages();
module.exports = {
  reactStrictMode: false,
  build: {
    transpile: ['gsap'],
  },
};
```

- **Issue 1:** Second assignment **replaces** the entire export. **`next-images` is never applied.**
- **Issue 2:** `build.transpile` is **not** a documented top-level Next 13 config key (transpilation is typically `transpilePackages: ['gsap']` in Next 12.1+). Likely **no-op**, affecting GSAP in `node_modules` if ESM/CJS issues appear.
- **`reactStrictMode: false`:** Hides double-invoke effects; acceptable for legacy revival but masks Strict Mode bugs.

### 4.2 SSR vs client-only code

- **[ethereum/web3.js](../ethereum/web3.js):** Uses `typeof window !== 'undefined' && window.web3` branch vs Infura HTTP provider. Anything importing this module on the server executes `getProviderUrl()` which needs `ENV.INFURA_PROJECT_ID` at **build/import** time for SSR bundles.
- **Firebase:** Initialized at module scope in [firebase.js](../firebase.js) with `process.env.*` — standard for Next but **must not** assume `window` in API routes if any are added later.
- **Web3 in pages:** NFT and admin pages import `ethereum/web3` and instantiate contracts — ensure those paths are not forced into SSR without `dynamic(..., { ssr: false })` where needed (verify in Phase 3 for any `getServerSideProps` + web3 overlap; current read shows heavy client usage).

### 4.3 Node version

- [package.json](../package.json) has **no `engines`** field. Next 13.4.19 requires **Node `>=16.8.0`**.
- **Recommendation:** Add `"engines": { "node": ">=18 <23" }` (or match Vercel LTS) for reproducible CI and Vercel.

### 4.4 Install / build status

- **`node_modules` absent** in audited environment; **`npm run build` not executed** here.
- **`gsap-bonus.tgz` missing from repo:** expect **immediate install failure** until dependency is replaced or file supplied.

---

## 5. Code quality flags

### 5.1 Dead or legacy paths

- Multiple entry experiences: [pages/index.js](../pages/index.js) (new marketing home), [pages/vone.js](../pages/vone.js), [pages/old-home/](../pages/old-home/), [pages/new-home/](../pages/new-home/), [pages/under-construction.js](../pages/under-construction.js). Clarify canonical routes for portfolio demo.
- [components/AuctionTimer.js](../components/AuctionTimer.js): entire moment-based implementation **commented out**.
- [dummydata.json](../dummydata.json) + hardcoded featured data in `_app.js` for landing — fine for demo if documented; otherwise looks like unfinished wiring.

### 5.2 Filename and import fragility

- **`components/PlaceBidModal .js`** (space before `.js`). Imported as `'./PlaceBidModal '` in [components/PlaceBidButton.js](../components/PlaceBidButton.js). Works on case-sensitive FS but breaks many tools and is easy to break.

### 5.3 Logic / correctness smells

- **`ButtonMetaMask.js` `!accounts.length > 0`:** Operator precedence makes this `(!accounts.length) > 0`. It may appear to work for typical arrays but is **incorrect style** and should be `accounts.length === 0`.
- **NFT Etherscan link:** Hardcoded mainnet + stray space in URL (Section 2.2).

### 5.4 UI / metadata polish

- [pages/_app.js](../pages/_app.js) favicon `href` includes a **stray single quote**: `href="'../imgs/logos/vault721-new.png"`.
- Twitter `meta` `content` uses **relative** `../imgs/...` paths which are invalid for absolute OG/Twitter URLs.

### 5.5 Security / portfolio optics

- **Admin wallet** in `NEXT_PUBLIC_ADMIN_WALLET` is necessarily public for client-driven txs; document that this wallet should hold **minimal test ETH** only.
- **No automated tests** in repo; no CI config observed in file list.

---

## 6. Testing gaps

- No unit, integration, or E2E tests.
- No GitHub Actions / CI workflow files in the audited file set.
- Manual smoke path for revival: install, build, admin login, NFT detail, place bid, MetaMask chain switch.

---

## 7. Recommended Phase 2 themes (preview only)

Align `eslint-config-next` with Next 13; replace `gsap-bonus` with public `gsap` and strip or rewrite Club plugins; replace `react-quill` with a maintained editor; migrate `moment` to `dayjs`; add Sepolia branches to `ethereum/web3.js` and `URL_LINKS.ETHERSCAN`; fix `ButtonMetaMask` connected-state logic; move SendGrid (and optionally OpenSea) secrets server-side; repair `next.config.js` (`transpilePackages`, image pipeline); add `.env.example` and `engines`; rename `PlaceBidModal .js`; run full `npm install` / `npm run build` and capture failures.

---

*End of Phase 1 audit. Awaiting review before [MIGRATION_PLAN.md](MIGRATION_PLAN.md) (Phase 2).*
