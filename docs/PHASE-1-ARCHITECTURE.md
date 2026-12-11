# Phase 1: Architecture, Entity Mapping & Implementation Plan

## 1. Project Inputs

| Input | Value | Status |
|-------|-------|--------|
| Repository URL | greenfield | Confirmed |
| Launch markets | India (primary) | UNKNOWN — propose: India first, then UAE, UK, US |
| Later markets | International | UNKNOWN — propose: UAE, UK, US, EU in later phases |
| Launch currencies | INR | UNKNOWN — propose: INR (launch), USD/EUR/GBP/AED (later) |
| Reporting (base) currency | INR | UNKNOWN — propose: INR |
| Launch languages | English | UNKNOWN — propose: English (launch), Hindi (Phase 8+) |
| Products sold | Apparel and fabric by length | UNKNOWN — propose: both |
| Payment providers (sandbox) | Razorpay, Stripe | UNKNOWN — propose: Razorpay (India), Stripe (international) |
| Shipping providers (sandbox) | Shiprocket | UNKNOWN — propose: Shiprocket (India), DHL (international) |
| Cash on delivery required | Yes | UNKNOWN — propose: yes, for India |
| Hosting target | Linux VPS / Docker | UNKNOWN — propose: Docker on Linux VPS, optional AWS/Azure |
| GSTIN(s) and state(s) | — | UNKNOWN — required before invoicing goes live |
| Highest aggregate turnover since 2017-18 | — | UNKNOWN — determines e-invoicing requirement |
| Preceding FY aggregate turnover | — | UNKNOWN — determines HSN digit count |
| Exports planned | — | UNKNOWN — propose: under LUT |
| Grievance officer details | — | UNKNOWN — required before launch, configurable in admin |

**All UNKNOWN values are listed above with proposed defaults. None will be invented; each must be confirmed before the relevant phase.**

## 2. Version & License Verification

### Pinned Stack Versions

| Package | Version | License | Status |
|---------|---------|---------|--------|
| **MedusaJS v2** | 2.23.2 | MIT | Approved |
| **Medusa B2B Starter** | main (pins 2.23.2) | MIT | Approved |
| **Next.js** | 16.5.1 | MIT | Approved |
| **React** | 19.3.1 | MIT | Approved |
| **TypeScript** | ^6.0.3 | Apache 2.0 | Approved |
| **Tailwind CSS** | ^3.4.1 (storefront) | MIT | Approved |
| **Node.js** | >=22.23.4 | MIT | Approved |
| **pnpm** | 9.15.0 | MIT | Approved |
| **Turbo** | ^2.3.3 | MIT | Approved |
| **PostgreSQL** | 17.x (latest stable) | PostgreSQL License | Approved |
| **Redis** | 8.x | AGPLv3 (server) | Approved — open-source option |
| **shadcn/ui** | latest | MIT | Approved |
| **Lucide Icons** | latest | ISC | Approved |
| **@medusajs/ui** | 4.3.0 | MIT | Approved |
| **Docker Engine** | latest stable | Apache 2.0 | Approved |
| **Nginx** | latest stable | BSD-2-Clause | Approved |
| **Vitest** | latest | MIT | Approved |
| **Playwright** | latest | Apache 2.0 | Approved |
| **ESLint** | ^9.13.0 | MIT | Approved |
| **Prettier** | ^2.8.8 | MIT | Approved |
| **Garage** (S3 storage) | latest | AGPLv3 | Approved |
| **Noto Sans / Noto Sans Devanagari** | latest | SIL OFL | Approved |
| **React Email** | latest | MIT | Approved |
| **GlitchTip** | latest | MIT | Approved |
| **ALTCHA** | latest | MIT | Approved |
| **ClamAV** | latest | GPLv2 | Approved |
| **Trivy** | latest | Apache 2.0 | Approved |
| **OSV-Scanner** | latest | Apache 2.0 | Approved |
| **Storybook** | latest | MIT | Approved |
| **axe-core** | latest | MPL 2.0 | Approved |
| **OpenTelemetry** | latest | Apache 2.0 | Approved |
| **Prometheus** | latest | Apache 2.0 | Approved |
| **Grafana** | latest | AGPLv3 | Approved |
| **Loki** | latest | AGPLv3 | Approved |

### Licenses to Confirm at Install Time
- PayPal Server SDK — confirm license is OSI-approved (expected MIT or Apache 2.0)
- Razorpay Node SDK — confirm MIT
- pdf-lib or Chromium PDF generation — confirm MIT/BSD

### Not Used (License Violations)
- MinIO — archived, no longer publishes binaries
- HashiCorp Vault — no longer open source (use OpenBao or SOPS)
- Sentry — source-available (use GlitchTip)
- Docker Desktop — not in production pipelines
- Terraform — no longer open source (use OpenTofu if needed)
- Google Analytics — proprietary (use Matomo/Umami/Plausible CE)
- reCAPTCHA — proprietary (use ALTCHA)

## 3. B2B Starter Capability Audit

### What the Medusa B2B Starter Provides

| Capability | Module/Feature | Reuse Strategy |
|-----------|---------------|----------------|
| Company accounts | `company` module (Company, Employee models) | Extend with GSTIN, tax ID, verification fields |
| Employee roles | Employee model with spending limits | Extend with buyer/approver/company-admin roles |
| Spending limits | Per-employee with reset frequency | Reuse as-is |
| Order approval workflows | `approval` module (Approval, ApprovalSettings, ApprovalStatus) | Extend for credit-limit holds |
| Quote negotiation | `quote` module (Quote, Message models) | Extend with expiry, reference number |
| Cart-to-company linking | Module links (cart-approvals, company-carts, etc.) | Reuse as-is |
| Order-to-company linking | `order-company` link | Reuse as-is |
| Admin: Companies page | Full CRUD with employee management | Extend with verification status |
| Admin: Approvals page | List and act on pending approvals | Reuse, extend UI |
| Admin: Quotes page | Full quote lifecycle management | Reuse, extend UI |
| Storefront: B2B account | Company management, employee views | Extend with verification UI |
| Storefront: Quotes | Request, view, accept/reject quotes | Reuse, extend with expiry |
| Cart validation hooks | Validate add-to-cart, update-cart, completion | Extend for MOQ, B2B rules |
| Order created hook | Post-order processing | Extend for B2B-specific logic |
| Search integration | InstantSearch adapter | Extend for textile attributes |

### What Must Be Built as Custom Modules

| Module | Purpose | Priority |
|--------|---------|----------|
| **textile-attributes** | Fabric type, GSM, weave, pattern, composition, care instructions | Phase 4 |
| **size-charts** | Market-specific size charts per category/brand | Phase 4 |
| **wholesale-packs** | Size-ratio packs (S:M:L:XL = 1:2:2:1) | Phase 4 |
| **fabric-selling** | Cut-to-length selling with min cut and increment | Phase 4 |
| **india-declarations** | MRP, manufacturer details, packaging type, Legal Metrology fields | Phase 4 |
| **store-branding** | Centralized brand colours, logo, typography, all store settings | Phase 3 |
| **india-tax** | GST tax module provider: price-dependent rates, CGST/SGST/IGST, HSN | Phase 9 |
| **invoice** | Indian tax invoices, credit notes, sequential numbering, PDF generation | Phase 12 |
| **e-invoice** | IRN and QR code adapter for GST e-invoicing portal | Phase 12 |
| **e-way-bill** | E-way bill generation for interstate shipments | Phase 12 |
| **razorpay-payment** | Razorpay payment provider module (UPI, cards, net banking, wallets) | Phase 11 |
| **paypal-payment** | PayPal payment provider module | Phase 11 |
| **cod-payment** | Cash on delivery manual provider with limits and PIN eligibility | Phase 11 |
| **pin-serviceability** | PIN code validation, COD eligibility, delivery estimates | Phase 9 |
| **business-verification** | GSTIN validation, document upload, verification workflow statuses | Phase 8 |
| **credit-accounts** | Credit terms, limits, outstanding balances, ageing, TDS | Phase 8 |
| **purchase-orders** | PO number, PO upload, PO-to-order linking | Phase 8 |
| **shiprocket-fulfillment** | Shiprocket shipping provider module | Phase 9 |
| **exchange-rates** | RBI/ECB reference rates, conversion snapshots | Phase 3 |
| **consent-management** | DPDP Act consent per purpose, withdrawal, records | Phase 7 |
| **grievance** | Grievance tracking with 48hr/1month deadlines | Phase 13 |
| **audit-log** | Structured audit logging for all admin actions | Phase 14 |
| **reporting** | Sales, inventory, B2B analytics, CSV exports | Phase 13 |
| **notification-templates** | Branded, translatable email/SMS templates | Phase 12 |

## 4. Medusa Entity Mapping

### Native Medusa Models (use directly)

| Entity | Medusa Module | Notes |
|--------|-------------|-------|
| stores | Store Module | Extend with branding metadata |
| products | Product Module | Use `material`, `origin_country`, `hs_code`, `weight` natively |
| product_variants | Product Module | Native SKU, prices, options, inventory |
| product_categories | Product Module | Native categories with tree |
| product_collections | Product Module | Native collections |
| product_images | Product Module | Native media handling |
| product_tags | Product Module | Native tags |
| product_options | Product Module | For size, colour |
| customers | Customer Module | Extend via links |
| customer_groups | Customer Module | Used for B2B pricing tiers |
| customer_addresses | Customer Module | Native addresses |
| price_lists | Pricing Module | For wholesale, customer-specific, promotional pricing |
| prices | Pricing Module | Per-variant, per-currency, per-region |
| promotions | Promotion Module | Coupon-based, automatic promotions |
| carts | Cart Module | Native cart with line items |
| cart_line_items | Cart Module | Native |
| orders | Order Module | Native order model |
| order_items | Order Module | Native |
| order_edits | Order Module | Native order editing |
| fulfillments | Fulfillment Module | Native with custom providers |
| fulfillment_sets | Fulfillment Module | Shipping zones |
| shipping_options | Fulfillment Module | Rate calculation |
| payments | Payment Module | Native with custom providers |
| payment_collections | Payment Module | Native |
| payment_sessions | Payment Module | Native |
| tax_rates | Tax Module | Base config (we override with custom provider) |
| tax_regions | Tax Module | Per-region tax config |
| regions | Region Module | Market configuration |
| currencies | Currency Module | ISO 4217 currencies |
| inventory_items | Inventory Module | Per-variant stock |
| inventory_levels | Inventory Module | Per-location stock |
| stock_locations | Stock Location Module | Warehouses |
| reservations | Inventory Module | Stock reservations |
| notifications | Notification Module | Event-driven notifications |
| users | User Module | Admin users |
| invites | User Module | Admin invites |
| returns | Order Module | Return requests |
| exchanges | Order Module | Exchange requests |
| claims | Order Module | Claims |
| refund_reasons | Payment Module | Refund categorization |

### Native Models Extended via Module Links

| Entity | Base Module | Custom Data | Link Strategy |
|--------|-----------|-------------|---------------|
| customers → business_accounts | Customer | GSTIN, company info, verification status | Module link |
| products → textile_attributes | Product | Fabric, GSM, weave, pattern, composition | Module link |
| products → india_declarations | Product | MRP, manufacturer, packaging type | Module link |
| products → size_charts | Product | Per-category/brand size chart | Module link |
| product_variants → wholesale_packs | Product | Pack ratio, pack pricing | Module link |
| stores → store_branding | Store | Logo, colors, typography, policies | Module link or custom module |
| orders → b2b_metadata | Order | PO reference, credit terms, approval status | Module link |

### Custom Models (new custom modules)

| Custom Module | Models | Relationships |
|---------------|--------|---------------|
| **company** (from B2B starter) | Company, Employee | → Customer (link), → CustomerGroup (link) |
| **approval** (from B2B starter) | Approval, ApprovalSettings, ApprovalStatus | → Cart (link) |
| **quote** (from B2B starter) | Quote, Message | → Cart/Order (link) |
| **textile-attributes** | TextileAttribute, AttributeValue, ProductTextileData | → Product (link) |
| **size-charts** | SizeChart, SizeChartEntry | → ProductCategory (link) |
| **wholesale-packs** | WholesalePack, PackLine | → ProductVariant (link) |
| **fabric-selling** | FabricSellingConfig | → Product (link) |
| **india-declarations** | IndiaProductDeclaration | → Product (link) |
| **store-branding** | StoreBranding, StorePolicy | → Store (link) |
| **india-tax** | GSTConfig, HSNRate, StateCode | Tax provider, no link |
| **invoice** | Invoice, InvoiceLine, CreditNote, CreditNoteLine, InvoiceSequence | → Order (link) |
| **e-invoice** | EInvoiceSubmission | → Invoice (link) |
| **e-way-bill** | EWayBill | → Fulfillment (link) |
| **business-verification** | VerificationRequest, VerificationDocument | → Company (link) |
| **credit-accounts** | CreditAccount, CreditTransaction, TDSRecord | → Company (link) |
| **purchase-orders** | PurchaseOrder | → Order (link) |
| **pin-serviceability** | PINCode, ServiceabilityRule | Config data |
| **exchange-rates** | ExchangeRate, RateSnapshot | Config data |
| **consent-management** | ConsentPurpose, ConsentRecord | → Customer (link) |
| **grievance** | Grievance, GrievanceMessage | → Customer (link), → Order (link) |
| **audit-log** | AuditEntry | Standalone |

## 5. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENTS                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │ B2C Store-   │  │ B2B Whole-   │  │ Medusa Admin         │  │
│  │ front        │  │ sale Portal  │  │ (with extensions)    │  │
│  │ (Next.js)    │  │ (Next.js)    │  │                      │  │
│  └──────┬───────┘  └──────┬───────┘  └──────────┬───────────┘  │
│         │                 │                      │              │
└─────────┼─────────────────┼──────────────────────┼──────────────┘
          │                 │                      │
          ▼                 ▼                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                     NGINX (Reverse Proxy + TLS)                 │
└─────────────────────────────┬───────────────────────────────────┘
                              │
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
┌──────────────────┐ ┌──────────────┐ ┌──────────────────┐
│ Medusa Server    │ │ Medusa       │ │ Next.js SSR      │
│ (API + Admin)    │ │ Worker       │ │ Server           │
│                  │ │              │ │                  │
│ Store API        │ │ Workflows    │ │ B2C + B2B        │
│ Admin API        │ │ Jobs         │ │ storefronts      │
│ Custom Routes    │ │ Subscribers  │ │                  │
│ Webhooks         │ │ Events       │ │                  │
└────────┬─────────┘ └──────┬───────┘ └──────────────────┘
         │                  │
         ▼                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SHARED INFRASTRUCTURE                       │
│                                                                 │
│  ┌────────────┐  ┌──────────┐  ┌────────────┐  ┌────────────┐ │
│  │ PostgreSQL │  │ Redis 8  │  │ Garage     │  │ SMTP       │ │
│  │            │  │          │  │ (S3)       │  │ Server     │ │
│  │ Database   │  │ Cache    │  │ Object     │  │            │ │
│  │ Migrations │  │ Events   │  │ Storage    │  │ Emails     │ │
│  │            │  │ Workflows│  │ Images     │  │            │ │
│  │            │  │ Locking  │  │ Documents  │  │            │ │
│  └────────────┘  └──────────┘  └────────────┘  └────────────┘ │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Observability: OpenTelemetry → Prometheus + Grafana + Loki │ │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘

EXTERNAL SERVICES (PAID, via adapters):
  ├── Razorpay (Indian payments)
  ├── Stripe (International payments)
  ├── PayPal (International payments)
  ├── Shiprocket (Indian shipping)
  ├── DHL / FedEx (International shipping)
  ├── GST E-Invoice Portal (via GSP)
  └── SMS/WhatsApp providers
```

## 6. Monorepo Structure

```
vabjosh/
├── apps/
│   ├── backend/                    # Medusa backend server
│   │   ├── src/
│   │   │   ├── modules/           # Custom Medusa modules
│   │   │   │   ├── company/       # (from B2B starter, extended)
│   │   │   │   ├── approval/      # (from B2B starter, extended)
│   │   │   │   ├── quote/         # (from B2B starter, extended)
│   │   │   │   ├── textile-attributes/  # NEW
│   │   │   │   ├── size-charts/         # NEW
│   │   │   │   ├── wholesale-packs/     # NEW
│   │   │   │   ├── fabric-selling/      # NEW
│   │   │   │   ├── india-declarations/  # NEW
│   │   │   │   ├── store-branding/      # NEW
│   │   │   │   ├── india-tax/           # NEW (Tax Provider)
│   │   │   │   ├── invoice/             # NEW
│   │   │   │   ├── e-invoice/           # NEW
│   │   │   │   ├── e-way-bill/          # NEW
│   │   │   │   ├── business-verification/ # NEW
│   │   │   │   ├── credit-accounts/     # NEW
│   │   │   │   ├── purchase-orders/     # NEW
│   │   │   │   ├── pin-serviceability/  # NEW
│   │   │   │   ├── exchange-rates/      # NEW
│   │   │   │   ├── consent-management/  # NEW
│   │   │   │   ├── grievance/           # NEW
│   │   │   │   ├── audit-log/           # NEW
│   │   │   │   └── reporting/           # NEW
│   │   │   ├── providers/         # Custom Medusa providers
│   │   │   │   ├── razorpay-payment/    # NEW
│   │   │   │   ├── paypal-payment/      # NEW
│   │   │   │   ├── cod-payment/         # NEW
│   │   │   │   ├── shiprocket-fulfillment/ # NEW
│   │   │   │   └── india-tax-provider/  # NEW
│   │   │   ├── workflows/        # Custom workflows
│   │   │   ├── api/              # Custom API routes
│   │   │   ├── admin/            # Medusa Admin extensions
│   │   │   ├── links/            # Module links
│   │   │   ├── subscribers/      # Event subscribers
│   │   │   ├── jobs/             # Scheduled jobs
│   │   │   ├── search/           # Search configuration
│   │   │   └── utils/            # Shared utilities
│   │   ├── medusa-config.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── storefront/                # Next.js storefront
│       ├── src/
│       │   ├── app/
│       │   │   ├── [countryCode]/
│       │   │   │   ├── (b2c)/    # B2C retail routes
│       │   │   │   └── (b2b)/    # B2B wholesale routes
│       │   │   └── api/          # Next.js API routes (webhooks)
│       │   ├── modules/          # UI feature modules
│       │   │   ├── account/
│       │   │   ├── cart/
│       │   │   ├── checkout/
│       │   │   ├── products/
│       │   │   ├── quotes/       # (from B2B starter)
│       │   │   ├── b2b/          # NEW: B2B-specific UI
│       │   │   ├── textile/      # NEW: textile-specific UI
│       │   │   └── ...
│       │   ├── lib/
│       │   │   ├── data/         # Server actions
│       │   │   ├── context/      # React contexts
│       │   │   ├── hooks/        # Custom hooks
│       │   │   └── util/         # Utilities
│       │   ├── styles/           # Global styles, design tokens
│       │   └── types/            # TypeScript types
│       ├── public/
│       │   └── fonts/            # Self-hosted Noto Sans
│       ├── next.config.ts
│       ├── package.json
│       └── tailwind.config.ts
│
├── packages/                      # Shared packages (optional)
│   └── shared-types/              # Shared TypeScript types
│
├── docker/
│   ├── Dockerfile.backend
│   ├── Dockerfile.storefront
│   ├── Dockerfile.nginx
│   ├── docker-compose.yml         # Production
│   ├── docker-compose.dev.yml     # Development
│   └── nginx/
│       └── nginx.conf
│
├── scripts/
│   ├── setup-server.sh
│   ├── deploy.sh
│   ├── migrate.sh
│   ├── backup.sh
│   ├── restore.sh
│   ├── rollback.sh
│   ├── healthcheck.sh
│   ├── tls-renew.sh
│   └── seed-demo.sh
│
├── docs/
│   ├── PHASE-1-ARCHITECTURE.md    # This document
│   ├── RESOURCES.md               # Resource register
│   ├── ADR/                       # Architecture Decision Records
│   ├── admin-manual/
│   ├── customer-guide/
│   ├── b2b-buyer-guide/
│   └── operations-manual/
│
├── .github/
│   └── workflows/                 # CI/CD (GitHub Actions / Forgejo)
│
├── .env.example
├── package.json                   # Root workspace
├── pnpm-workspace.yaml
├── turbo.json
├── eslint.config.mjs
├── prettier.config.mjs
└── README.md
```

## 7. Key Architectural Decisions

### ADR-001: Monorepo with pnpm + Turbo
Following the B2B starter pattern. Shared dependencies, coordinated builds, single CI pipeline.

### ADR-002: Single Next.js App for B2C and B2B
Both storefronts share one Next.js application with route groups: `(b2c)` and `(b2b)`. Shared components, design system and data layer. Customer segment determines which route group and which pricing/catalogue rules apply. This avoids duplicating the commerce foundation.

### ADR-003: Medusa B2B Starter as Foundation
Fork the B2B starter rather than starting from `create-medusa-app`. The starter gives us tested company, approval and quote modules. We extend them in-place following Medusa's module extension patterns.

### ADR-004: Custom Tax Module Provider for India
Medusa's built-in tax rates do not support price-dependent rates. We build a custom Tax Module Provider that:
- Checks item taxable value against configurable HSN + price-range rules
- Splits into CGST+SGST (intra-state) or IGST (inter-state) based on seller and buyer state codes
- Returns tax lines the Order Module stores

### ADR-005: Integer Money
All monetary calculations use integer minor units (paise for INR, cents for USD). Medusa stores prices in minor units natively. Our custom modules follow the same convention. Display formatting happens at the UI layer only.

### ADR-006: Shared Design System
One design system built on shadcn/ui with Tailwind CSS, using design tokens derived from store branding settings. Used across B2C storefront, B2B portal and admin extensions.

### ADR-007: Provider Isolation
Every payment, shipping and tax integration is an isolated Medusa provider module. No provider-specific logic leaks into core commerce workflows. Provider selection is configuration-driven by market, currency and payment method.

### ADR-008: Module Links, Not Foreign Keys Between Modules
Following Medusa v2 architecture: modules are isolated. Cross-module relationships use Medusa's module link system. Foreign keys and referential integrity are used _within_ each custom module.

## 8. Implementation Phase Plan

### Phase 2: Project Setup, Database & Infrastructure
- Clone B2B starter into repo
- Configure pnpm workspace, turbo, TypeScript strict, ESLint, Prettier
- Docker Compose for dev (PostgreSQL, Redis, Garage)
- Verify Medusa boots, runs migrations, admin accessible
- Set up CI pipeline skeleton (lint, type-check, test)
- Create RESOURCES.md from Appendix A

### Phase 3: Store Configuration, Branding, Markets & Languages
- Build `store-branding` module (logo, colors, typography, policies)
- Configure India region with INR, en-IN locale
- Set up currency management
- Build `exchange-rates` module with RBI/ECB rate fetching
- Self-host Noto Sans / Noto Sans Devanagari fonts
- Implement i18n architecture with Medusa Translation Module
- Admin: branding settings page, market configuration

### Phase 4: Product Catalogue & Variant Management
- Build `textile-attributes` module (fabric, GSM, weave, pattern, composition)
- Build `size-charts` module (per-category/brand, per-market size system)
- Build `india-declarations` module (MRP, manufacturer, packaging type)
- Build `wholesale-packs` module (size-ratio packs)
- Build `fabric-selling` module (cut-to-length with min/increment)
- Configure product options (size, colour)
- Bulk CSV import/export with validation
- Admin: product management with textile attributes

### Phase 5: Inventory & Warehouse Management
- Configure Medusa Inventory + Stock Location modules
- Extend for dye lot/batch tracking
- Implement reservation logic for concurrent checkout
- Low-stock alerts
- Bulk stock updates
- Inventory movement history
- Admin: warehouse and inventory management

### Phase 6: Pricing Engine
- Configure Medusa Pricing Module for B2C (retail, promotional, sale)
- Configure Price Lists for wholesale tiers and customer-group pricing
- Build centralized pricing service with precedence rules
- Volume-based pricing tiers (configurable thresholds and counting)
- Currency-aware pricing
- Admin: pricing management with tier configuration

### Phase 7: Customer Authentication & B2C Storefront
- Configure Medusa Customer Module with auth
- Build `consent-management` module (DPDP Act)
- B2C storefront: homepage, product listing, product detail, size charts
- Faceted search and filtering (size, colour, fabric, price, country of origin)
- Cart and wishlist
- Guest checkout option
- Customer account (profile, addresses, order history)
- SEO: server-rendered pages, structured data, sitemaps

### Phase 8: B2B Accounts, Verification, Wholesale Pricing & Quotations
- Extend Company module with GSTIN field, tax ID
- Build `business-verification` module (workflow: submitted → review → approved/rejected/suspended)
- Build `credit-accounts` module (limits, terms, TDS, ageing)
- Build `purchase-orders` module (PO number, upload, linking)
- Extend Quote module with expiry, reference number
- B2B storefront: registration, verification, wholesale catalogue
- Bulk quantity selectors, size-by-colour grid, CSV ordering
- Quote management UI
- Purchase order management UI

### Phase 9: Taxation & Shipping
- Build `india-tax` provider module (price-dependent GST, CGST/SGST/IGST, HSN)
- Build `pin-serviceability` module (India Post PIN data, COD eligibility)
- Build `shiprocket-fulfillment` provider module
- Configure Medusa Fulfillment Module with shipping zones
- International tax configuration (VAT, sales tax)
- Shipping rate calculation (flat, weight-based, free thresholds)
- Admin: tax configuration, shipping zones

### Phase 10: Cart, Checkout & Order Management
- Cart validation (MOQ, order multiples, B2B rules)
- Checkout flow (address, shipping, payment, confirmation)
- Order workflows (create, confirm, cancel, edit)
- Partial fulfilment
- Returns and exchanges
- Order event timeline
- B2B: approval workflow integration, credit-term checkout

### Phase 11: Indian & International Payment Integrations
- Build `razorpay-payment` provider (UPI, cards, net banking, wallets)
- Build Stripe provider configuration (use Medusa's official provider)
- Build `paypal-payment` provider
- Build `cod-payment` provider (configurable limits, PIN eligibility, fees)
- Webhook verification and idempotency
- Sandbox testing for all providers
- Saved cards with provider tokenization

### Phase 12: Invoicing, Credit Accounts & Notifications
- Build `invoice` module (sequential numbering, immutable invoices, credit notes)
- PDF generation (headless Chromium or pdf-lib)
- Build `e-invoice` adapter (IRN, QR code)
- Build `e-way-bill` adapter
- GSTR-1-ready export
- Notification templates (branded, translatable)
- Email notifications for all lifecycle events
- Credit due reminders

### Phase 13: Admin Portal Extensions & Reporting
- Dashboard with retail and wholesale metrics
- Build `reporting` module (revenue, sales by segment, top products, etc.)
- Build `grievance` module (48hr acknowledgement, 1 month resolution deadlines)
- CSV exports and date-range filters
- Admin: all 26 admin modules listed in Section 15

### Phase 14: Security Hardening, Testing & Accessibility
- OWASP ASVS Level 2 verification
- MFA for admin users
- Rate limiting, CSP, security headers
- Build `audit-log` module
- Concurrency and webhook-replay tests
- Load testing
- Automated accessibility checks (axe)
- Visual regression tests (Playwright)
- SBOM generation (Syft/CycloneDX)
- Dependency scanning (Trivy, OSV-Scanner)

### Phase 15: Docker Deployment & Documentation
- Production Dockerfiles (multi-stage builds)
- Production docker-compose with Nginx, TLS
- All deployment scripts (setup, deploy, migrate, backup, restore, rollback, healthcheck, tls-renew, seed)
- README.md at root and per module
- Administrator manual
- Customer guide (B2C)
- B2B buyer guide
- Operations & deployment manual
- OpenAPI documentation for custom routes
- Production readiness checklist

## 9. Risk Register

| Risk | Impact | Mitigation |
|------|--------|------------|
| Medusa v2 API changes in minor versions | Medium | Pin exact versions, test before upgrading |
| Indian tax rules change | High | Tax rules are configuration, not code; legal review before launch |
| Payment provider SDK breaking changes | Medium | Isolate behind provider interface |
| Performance on low-end Android devices | Medium | Performance budgets in CI, mobile testing |
| DPDP Act rules not yet fully notified | Medium | Build consent framework, adjust when rules finalize |
| E-invoicing portal API availability | Medium | Queue-based retry, manual fallback |
| Concurrent inventory overselling | High | Transactional reservations, optimistic locking, load tests |

## 10. Items Requiring External Approval Before Launch

1. **Tax professional**: GST rates, HSN codes, invoice formats, e-invoice setup, GSTR-1 export format
2. **Legal counsel**: Privacy notices, DPDP Act consent text, consumer protection declarations, Legal Metrology compliance, terms and conditions
3. **Accessibility auditor**: WCAG 2.2 AA and IS 17802 audit
4. **Security penetration tester**: Pre-launch security assessment (recommended)
5. **Business owner**: All UNKNOWN project inputs listed in Section 1

---

**Phase 1 Status: COMPLETE**

Next: Phase 2 — Project setup, database and infrastructure. This phase will clone the B2B starter, configure the monorepo, set up Docker Compose for development, and verify that Medusa boots successfully.
