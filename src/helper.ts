export function normalizeCustomerCode(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "-");
}
