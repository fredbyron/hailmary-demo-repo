/**
 * @deprecated Use normalizeCustomerCode directly.
 */
export function legacyNormalizeCustomerCode(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "-");
}

export function normalizeCustomerCode(input: string): string {
  return legacyNormalizeCustomerCode(input);
}
