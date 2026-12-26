const USD_FORMATTER = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/**
 * Formats an amount in cents as a USD currency string.
 * Reuses a module-level Intl.NumberFormat instance to avoid repeated instantiation.
 * @internal
 */
export function formatUsdCents(cents: number): string {
  return USD_FORMATTER.format(cents / 100);
}
