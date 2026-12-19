import type { ExecArgs } from "@medusajs/framework/types"
import { CONSENT_MANAGEMENT_MODULE } from "../modules/consent-management"

export default async function consentPurposesSeed({ container }: ExecArgs) {
  const service = container.resolve(CONSENT_MANAGEMENT_MODULE)

  const existing = await service.listConsentPurposes({})
  if (existing.length > 0) {
    console.log("Consent purposes already seeded, skipping.")
    return
  }

  const purposes = [
    {
      code: "essential",
      name: "Essential Services",
      description:
        "Processing necessary to fulfil your order, process payments, and provide customer support. This cannot be withdrawn while you have active orders.",
      legal_basis: "contract" as const,
      is_required: true,
      data_categories: ["name", "email", "phone", "address", "order_history"],
      display_order: 1,
    },
    {
      code: "marketing_email",
      name: "Marketing Communications (Email)",
      description:
        "Receive promotional emails about new collections, sales, and offers. You can unsubscribe at any time.",
      legal_basis: "consent" as const,
      is_required: false,
      data_categories: ["email", "purchase_preferences"],
      display_order: 2,
    },
    {
      code: "marketing_sms",
      name: "Marketing Communications (SMS)",
      description:
        "Receive promotional SMS messages about sales and offers. Standard messaging rates may apply.",
      legal_basis: "consent" as const,
      is_required: false,
      data_categories: ["phone", "purchase_preferences"],
      display_order: 3,
    },
    {
      code: "personalization",
      name: "Personalized Experience",
      description:
        "Allow us to personalize your shopping experience based on your browsing and purchase history.",
      legal_basis: "consent" as const,
      is_required: false,
      data_categories: [
        "browsing_history",
        "purchase_history",
        "preferences",
      ],
      retention_days: 365,
      display_order: 4,
    },
    {
      code: "analytics",
      name: "Analytics & Improvement",
      description:
        "Help us improve our products and services through anonymized usage analytics.",
      legal_basis: "legitimate_interest" as const,
      is_required: false,
      data_categories: ["browsing_behavior", "device_info"],
      retention_days: 730,
      display_order: 5,
    },
    {
      code: "third_party_sharing",
      name: "Third-Party Data Sharing",
      description:
        "Allow sharing of non-sensitive data with trusted partners for joint offers and services. Data is never sold.",
      legal_basis: "consent" as const,
      is_required: false,
      data_categories: ["purchase_preferences", "demographics"],
      display_order: 6,
    },
  ]

  await service.createConsentPurposes(purposes)
  console.log(`Seeded ${purposes.length} DPDP Act consent purposes.`)
}
