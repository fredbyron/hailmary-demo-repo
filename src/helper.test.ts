import { expect, test } from "bun:test";
import { normalizeCustomerCode } from "./helper";

test("normalizes customer codes for routing keys", () => {
  expect(normalizeCustomerCode("  northbridge treasury  ")).toBe("NORTHBRIDGE-TREASURY");
});
