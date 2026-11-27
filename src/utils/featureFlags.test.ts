import { describe, it, expect } from "vitest";
import { FEATURE_FLAGS, isInventoryV1Enabled } from "./featureFlags";

describe("FeatureFlags Suite", () => {
  it("should have INVENTORY_SIMPLE_V1 defined as boolean or true by default", () => {
    expect(typeof FEATURE_FLAGS.INVENTORY_SIMPLE_V1).toBe("boolean");
    expect(isInventoryV1Enabled()).toBe(true);
  });

  it("should provide default inventory settings correctly", () => {
    expect(FEATURE_FLAGS.DEMO_MODE).toBeDefined();
    expect(FEATURE_FLAGS.ALLOW_NEGATIVE_STOCK_OVERRIDE).toBeDefined();
  });
});
