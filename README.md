# n8n-finance-ops-lite

Free, MIT-licensed **n8n v1.x** finance automation starter workflow built **100% with standard built-in n8n core nodes** — zero paid third-party APIs, zero community nodes, zero cloud uploads.

## What's Included (Lite Open-Source Demo)

- `workflows/invoice_anomaly_router_lite.n8n.json` — 7-node **Invoice Math Validator & Anomaly Router** (`Manual Trigger` + `Webhook Trigger` → `Code` integer-cent math validator → `If` router → separate `Clean` vs `Needs-Review` CSV exports → `Respond to Webhook`).
- `samples/sample_invoices.json` — 4 sample invoices (2 clean, 1 subtotal+tax math mismatch, 1 missing vendor/invalid date).
- `test_lite.mjs` — Zero-dependency Node.js schema + execution test.

## Quick Start

1. Open your self-hosted n8n v1.x instance → **Add Workflow → ⋯ → Import from File** → select `workflows/invoice_anomaly_router_lite.n8n.json`.
2. Verify locally with Node.js (optional):

```bash
node test_lite.mjs
```

Verified output:

```text
[PASS] Schema valid: invoice_anomaly_router_lite.n8n.json (7 built-in core nodes)
[PASS] Live execution: 4 sample invoices -> 2 clean, 2 flagged for review
```

## Lite vs. Full Production Pack ($29 Early-Bird)

| Feature | `n8n-finance-ops-lite` (Free MIT) | [n8n Finance Ops Workflow Pack v1.0](https://jess-dev-tools.myshoppex.io/product/n8n-finance-ops-workflow-pack-v1-0-2-production-templates-early-bird-29-value-39) ($29 Early-Bird) |
|---|---|---|
| Built-in n8n core nodes only (zero paid APIs) | Yes (7 nodes) | Yes (25 nodes across 2 workflows) |
| Direct local PDF text extraction (`Extract from File`) | JSON input only | Full batch PDF folder + HTTP PDF upload |
| Multi-currency detection (25+ currencies + VAT/GST) | Basic USD/EUR | 25+ currencies + confidence scoring + multi-currency batch KPI |
| Multi-Platform E-Commerce Payout Reconciler (Shopify, Amazon, Stripe, PayPal) | — | Included (13-node exact integer-cent P&L + fee-spike & chargeback alerts) |
| Google Sheets / Slack / Notion swap guides & full test suite | Basic test | Full 3-step setup guides + sample datasets + verification suite |

- **Get the Full 2-Workflow Production Pack ($29 Early-Bird, Value $39)**: [n8n Finance Ops Workflow Pack v1.0 on Shoppex](https://jess-dev-tools.myshoppex.io/product/n8n-finance-ops-workflow-pack-v1-0-2-production-templates-early-bird-29-value-39) (one-time payment, commercial license, 7-day fix-or-refund guarantee).
- **Prefer standalone local Python CLIs?** Browse all 10 free MIT Lite tools at [jessjcccc-cloud](https://github.com/jessjcccc-cloud) or get all 10 Pro suites in the [$79 All-Access 10-in-1 Bundle](https://jess-dev-tools.myshoppex.io/product/all-access-8-in-1-offline-python-automation-bundle-v1-0-save-57-value-183) (Value $227, Save 65%).
- **Official Site**: [jessjcccc-cloud.github.io](https://jessjcccc-cloud.github.io/)

## License

MIT — see `LICENSE`.

---

## Free Web Calculators, Guides & Full Offline Suite (30 Tools)

| Tier | What You Get | Link |
|---|---|---|
| **Free Lite (MIT)** | Core zero-dependency offline Python CLI in this repo | Included here |
| **Pro Edition** | Full offline automation, HTML/CSV/JSON executive reports & edge-case checks | [n8n Finance Ops Pack ($29) / 2-in-1 Bundle ($49)](https://jess-dev-tools.myshoppex.io/product/n8n-2-in-1-complete-finance-e-commerce-ops-bundle-v1-0-5-production-templates-49-value-78-save-37) |
| **All-Access Mega Bundle v2.2 ($129, Save 68%)** | All **30 offline Python CLIs, n8n packs & vaults** (15 unified modules, one-time download) | [Get All 30 Tools ($129)](https://jess-dev-tools.myshoppex.io/product/all-access-complete-mega-bundle-v2-0-every-offline-tool-n8n-workflow-129-value-397-save-68) |

- **Free Interactive Calculator (Zero Backend)**: [Free Shopify & Stripe Fee Calculator](https://jessjcccc-cloud.github.io/tools/shopify-stripe-fee-calculator.html)
- **In-Depth Offline Guide**: [Self-Hosted n8n Finance & E-Commerce Workflows Guide](https://jessjcccc-cloud.github.io/guides/self-hosted-n8n-finance-ecommerce-workflows.html)
- **Full 30-Tool Catalog & 4 Free Calculators**: [Jess Dev Tools](https://jessjcccc-cloud.github.io/)
