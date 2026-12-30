/**
 * Affiliate slot configuration.
 *
 * Empty values keep every slot hidden. Set these in Vercel (or `.env.local`)
 * to turn the matching slots on:
 *   NEXT_PUBLIC_SPOTHERO_AFFILIATE_URL
 *   NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG
 */
export const affiliateConfig = {
  spotheroUrl: (process.env.NEXT_PUBLIC_SPOTHERO_AFFILIATE_URL ?? "").trim(),
  amazonAssociatesTag: (process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG ?? "").trim(),
};

export function spotheroAffiliateUrl(): string | null {
  return affiliateConfig.spotheroUrl || null;
}

export function amazonAssociatesTag(): string | null {
  return affiliateConfig.amazonAssociatesTag || null;
}

export function amazonAffiliateUrl(query: string): string | null {
  const tag = amazonAssociatesTag();
  if (!tag) return null;
  const params = new URLSearchParams({ k: query, tag });
  return `https://www.amazon.com/s?${params.toString()}`;
}

export function anyAffiliateSlotEnabled(): boolean {
  return Boolean(spotheroAffiliateUrl() || amazonAssociatesTag());
}
