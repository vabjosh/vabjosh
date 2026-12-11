# Resource Register

All resources the platform uses. Every paid item is marked **PAID**.

Cost key:
- **FREE** = no charge
- **FREE TIER** = free up to a limit, then paid
- **PAID** = always costs money

Verify each license and price at install time.

---

## Frontend

| Resource | Purpose | Version | License | Cost | Charges | Sign-up | Link | Alternative |
|----------|---------|---------|---------|------|---------|---------|------|-------------|
| Next.js | Web framework | 16.5.1 | MIT | FREE | — | — | https://nextjs.org | — |
| React | UI library | 19.3.1 | MIT | FREE | — | — | https://react.dev | — |
| TypeScript | Typed JavaScript | ^6.0.3 | Apache 2.0 | FREE | — | — | https://typescriptlang.org | — |
| Tailwind CSS | Styling | ^3.4.1 | MIT | FREE | — | — | https://tailwindcss.com | — |
| shadcn/ui | UI components | latest | MIT | FREE | — | — | https://ui.shadcn.com | — |
| Lucide | Icons | latest | ISC | FREE | — | — | https://lucide.dev | — |
| Noto Sans | Latin font | latest | SIL OFL | FREE | — | — | https://fonts.google.com/noto/specimen/Noto+Sans | — |
| Noto Sans Devanagari | Hindi script font | latest | SIL OFL | FREE | — | — | https://fonts.google.com/noto/specimen/Noto+Sans+Devanagari | — |
| Storybook | Component docs | latest | MIT | FREE | — | — | https://storybook.js.org | — |

## Backend & Data

| Resource | Purpose | Version | License | Cost | Charges | Sign-up | Link | Alternative |
|----------|---------|---------|---------|------|---------|---------|------|-------------|
| Node.js | Runtime | >=22.23.4 | MIT | FREE | — | — | https://nodejs.org | — |
| MedusaJS v2 | Commerce backend | 2.23.2 | MIT | FREE | — | — | https://medusajs.com | Medusa Cloud is PAID, not used |
| Medusa B2B starter | B2B reference code | main (2.23.2) | MIT | FREE | — | — | https://github.com/medusajs/b2b-starter | — |
| PostgreSQL | Database | 17.x | PostgreSQL License | FREE | — | — | https://postgresql.org | — |
| Redis 8 | Cache, events, workflows | 8.x | AGPLv3 | FREE | — | — | https://redis.io | Valkey (BSD-3-Clause), after full test suite passes |
| Meilisearch CE | Search (optional) | latest | MIT | FREE | — | — | https://meilisearch.com | Medusa native PG search |
| Garage | S3-compatible object storage | latest | AGPLv3 | FREE | — | — | https://garagehq.deuxfleurs.fr | AWS S3 (PAID, optional) |
| React Email | Email templates | latest | MIT | FREE | — | — | https://react.email | — |
| pdf-lib | Invoice PDF generation | latest | MIT | FREE | — | — | https://pdf-lib.js.org | Headless Chromium (BSD) |

## Infrastructure & Operations

| Resource | Purpose | Version | License | Cost | Charges | Sign-up | Link | Alternative |
|----------|---------|---------|---------|------|---------|---------|------|-------------|
| Docker Engine | Containers | latest | Apache 2.0 | FREE | — | — | https://docs.docker.com/engine | Podman (Apache 2.0) |
| Nginx | Reverse proxy | latest | BSD-2-Clause | FREE | — | — | https://nginx.org | — |
| Let's Encrypt | TLS certificates | — | — | FREE | — | — | https://letsencrypt.org | — |
| OpenBao | Secrets management | latest | MPL 2.0 | FREE | — | — | https://openbao.org | SOPS (MPL 2.0) |
| OpenTelemetry | Tracing & metrics | latest | Apache 2.0 | FREE | — | — | https://opentelemetry.io | — |
| Prometheus | Metrics | latest | Apache 2.0 | FREE | — | — | https://prometheus.io | — |
| Grafana | Dashboards | latest | AGPLv3 | FREE | — | — | https://grafana.com/oss | — |
| Loki | Logs | latest | AGPLv3 | FREE | — | — | https://grafana.com/oss/loki | — |
| GlitchTip | Error tracking | latest | MIT | FREE | — | — | https://glitchtip.com | — |
| Umami | Web analytics | latest | MIT | FREE | — | — | https://umami.is | Matomo (GPLv3), Plausible CE (AGPLv3) |
| ClamAV | Upload malware scanning | latest | GPLv2 | FREE | — | — | https://clamav.net | — |
| ALTCHA | Bot protection | latest | MIT | FREE | — | — | https://altcha.org | — |

## Testing, Quality & Security

| Resource | Purpose | Version | License | Cost | Charges | Sign-up | Link | Alternative |
|----------|---------|---------|---------|------|---------|---------|------|-------------|
| Vitest | Unit tests | latest | MIT | FREE | — | — | https://vitest.dev | — |
| Playwright | E2E & visual tests | latest | Apache 2.0 | FREE | — | — | https://playwright.dev | — |
| axe-core | Accessibility tests | latest | MPL 2.0 | FREE | — | — | https://github.com/dequelabs/axe-core | — |
| Lighthouse CI | Performance budgets | latest | Apache 2.0 | FREE | — | — | https://github.com/GoogleChrome/lighthouse-ci | — |
| ESLint | Code quality | ^9.13.0 | MIT | FREE | — | — | https://eslint.org | — |
| Prettier | Code formatting | ^2.8.8 | MIT | FREE | — | — | https://prettier.io | — |
| Trivy | Vulnerability scanning | latest | Apache 2.0 | FREE | — | — | https://trivy.dev | — |
| OSV-Scanner | Vulnerability scanning | latest | Apache 2.0 | FREE | — | — | https://osv.dev | — |
| Renovate | Dependency updates | latest | AGPLv3 | FREE | — | — | https://github.com/renovatebot/renovate | — |
| Syft | SBOM generation | latest | Apache 2.0 | FREE | — | — | https://github.com/anchore/syft | CycloneDX tools (Apache 2.0) |

## Source Code & CI

| Resource | Purpose | Version | License | Cost | Charges | Sign-up | Link | Alternative |
|----------|---------|---------|---------|------|---------|---------|------|-------------|
| GitHub + GitHub Actions | Code hosting & CI | — | Proprietary | FREE TIER | Private repo CI minutes & storage beyond free tier | GitHub account | https://github.com | Forgejo + Forgejo Actions (GPLv3, FREE) |
| Forgejo + Forgejo Actions | Self-hosted code & CI | latest | GPLv3 | FREE | — | — | https://forgejo.org | — |

## Open Data

| Resource | Purpose | Version | License | Cost | Charges | Sign-up | Link | Alternative |
|----------|---------|---------|---------|------|---------|---------|------|-------------|
| OpenStreetMap | Maps & address data | — | ODbL | FREE | Attribution required | — | https://openstreetmap.org | — |
| India Post PIN directory | PIN code data | — | GODL-India | FREE | — | — | https://data.gov.in | — |
| RBI/ECB reference rates | Exchange rates | — | — | FREE | — | — | https://rbi.org.in | — |

## **PAID** Services (no open-source replacement)

| Resource | Purpose | Version | License | Cost | Charges | Sign-up | Link | Alternative |
|----------|---------|---------|---------|------|---------|---------|------|-------------|
| **Razorpay** | Indian payments (UPI, cards, net banking, wallets) | latest | SDK: MIT | **PAID** | Per successful transaction | Merchant KYC | https://razorpay.com | — |
| **Stripe** | International card payments | latest | SDK: MIT | **PAID** | Per successful transaction + intl card fees | Merchant account | https://stripe.com | — |
| **PayPal** | International payments | latest | SDK: TBD (confirm in Phase 1) | **PAID** | Per transaction + currency conversion | Business account | https://paypal.com | — |
| **Shipping carriers** | Shiprocket, Delhivery, DHL, FedEx | — | SDKs vary | **PAID** | Per shipment + COD handling | Carrier accounts | Various | — |
| **GST e-invoice/e-way bill** | Government portals (via GSP/ASP) | — | — | **PAID** | GSP/ASP access fees | GSTIN registration | https://einvoice.gst.gov.in | — |
| **Transactional email** | Email delivery provider | — | — | **PAID** | Per volume (or FREE if self-hosted SMTP) | Provider account | Various | Self-hosted SMTP (FREE, hard deliverability) |
| **SMS** | Transactional SMS | — | — | **PAID** | Per message + DLT registration | DLT + provider | Various | — |
| **WhatsApp Business** | Optional messaging | — | — | **PAID** | Per conversation | WhatsApp Business provider | Various | — |
| **Hosting** | Linux VPS / cloud servers | — | — | **PAID** | Monthly | Cloud provider | Various | — |
| **Domain name** | DNS | — | — | **PAID** | Yearly | Registrar | Various | — |
| **Backup storage** | Off-server backups | — | — | **PAID** | Per GB stored | Storage provider | Various | — |

## **PAID** Professional Services (before launch)

| Service | Purpose | Cost | Notes |
|---------|---------|------|-------|
| **Chartered Accountant** | GST rates, HSN codes, invoice formats, e-invoice setup | **PAID** | Required before tax go-live |
| **Legal counsel** | Privacy notices, consumer protection, Legal Metrology, policies | **PAID** | Required before launch |
| **Accessibility auditor** | WCAG 2.2 AA and IS 17802 audit | **PAID** | Required before launch |
| **Security penetration test** | Pre-launch security assessment | **PAID** | Recommended |
