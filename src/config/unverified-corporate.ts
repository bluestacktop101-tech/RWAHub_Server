/**
 * Internal-only placeholders. Do NOT render on the public site until values are confirmed.
 * Keep null/empty until legal/compliance provides verified data.
 */
export const unverifiedCorporate = {
  incorporationJurisdiction: null as string | null,
  registrationNumber: null as string | null,
  einOrTaxId: null as string | null,
  registeredOfficeAddress: null as string | null,
  additionalOfficeLocations: [] as string[],
  licenses: [] as { jurisdiction: string; licenseType: string; number: string }[],
  partnerships: [] as { name: string; type: string }[],
  foundingDate: null as string | null,
  fundingRounds: [] as { round: string; date: string; amount: string }[],
  auditors: [] as string[],
  custodianPartners: [] as string[],
} as const;