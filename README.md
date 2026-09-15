# Furlpay Solana Actions Template

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Solana](https://img.shields.io/badge/Solana-9945FF?style=flat-square&logo=solana&logoColor=white)

[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)

A production-ready **Solana Actions & Blinks** checkout template built on
Next.js — the same code that powers [furlpay.com](https://furlpay.com)'s
shareable payment links. Post a link on X or Discord and it unfurls into a
signable payment widget.

## What's spec-correct here (and often wrong elsewhere)

- ✅ `type: "action"` on GET metadata, `OPTIONS` preflight, and the full
  `ACTIONS_CORS_HEADERS` + `X-Action-Version` + `X-Blockchain-Ids` header set (sRFC 31)
- ✅ **Dollar-denominated amounts** — the SOL path converts via a SOL/USD price
  instead of charging "25 SOL" for a $25 order
- ✅ **Idempotent merchant ATA creation** — first payment to a fresh token
  account doesn't fail
- ✅ `transferChecked` (validates mint + decimals on-chain) instead of `transfer`
- ✅ No live RPC needed to serialize: unsigned transactions use a placeholder
  blockhash that Blink clients replace per spec

## Run it

```bash
npm install
npm run dev
```

Then render your Blink at [dial.to](https://dial.to) with
`http://localhost:3000/api/actions/pay/demo_order`.

## Endpoints

| Route | Purpose |
|---|---|
| `GET /actions.json` | Maps site paths to Action API endpoints |
| `GET /api/actions/pay/[orderId]` | Blink metadata: icon, title, pay buttons |
| `POST /api/actions/pay/[orderId]?asset=USDC\|SOL` | Returns the base64 transaction to sign |
| `OPTIONS ...` | CORS preflight for Blink clients |

## Going to production

1. Set `MERCHANT_SOLANA_WALLET` to your treasury (see `.env.example`)
2. Replace `getOrder()` in `lib/solana.ts` with your real order lookup
3. Replace `SOLANA_SOL_USD_PRICE` with a live oracle (e.g. Pyth)
4. Register your deployed URL with the [Dialect registry](https://dial.to/register)
   so wallets render your Blinks as trusted

## Dependency security

This is a template: whatever it depends on, you inherit on day one. So the
dependency state is stated plainly rather than left for you to discover.

**Requires Node >= 20.9** (Next 16's floor).

`npm audit` reports 7 advisories, all inside the Solana SDK dependency chain and
all rooted in two packages:

| Package | Path | Status |
| --- | --- | --- |
| `bigint-buffer` | `@solana/spl-token` -> `@solana/buffer-layout-utils` | **No fixed version exists.** 1.1.5 is both the latest published version and a vulnerable one; the package is unmaintained. |
| `uuid` (<11.1.1) | `@solana/web3.js` -> `jayson` | No fix without downgrading `@solana/web3.js` to 0.0.3, which is not a real option. |

`@solana/web3.js`, `@solana/spl-token` and `@solana/actions` are already pinned
to their latest published releases (1.98.4, 0.4.15, 1.6.6), so there is no
upgrade that clears these. They are reported here rather than suppressed.

Practical exposure in this template is limited: `bigint-buffer`'s overflow is in
`toBigIntLE()`, and the only values reaching token serialisation here come from
`getOrder()` on the server, not from request input. That is a reason to be
unhurried, not a reason to call it fixed. If you extend this template so that
user-supplied amounts reach `@solana/spl-token`, re-evaluate.

## License

MIT
