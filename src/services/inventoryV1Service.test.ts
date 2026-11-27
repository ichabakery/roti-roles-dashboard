import { describe, it, expect } from "vitest";
import { calculateStockStatus } from "./inventoryV1Service";

describe("Inventory Stock Calculation & Status Logic", () => {
  it("should return 'high' when current stock is strictly greater than reorder point", () => {
    // Reorder point 30, stock 50 -> high
    expect(calculateStockStatus(50, 30)).toBe("high");
    expect(calculateStockStatus(31, 30)).toBe("high");
  });

  it("should return 'medium' when current stock exactly matches reorder point", () => {
    // Reorder point 30, stock 30 -> medium
    expect(calculateStockStatus(30, 30)).toBe("medium");
  });

  it("should return 'low' when current stock is less than reorder point", () => {
    // Reorder point 30, stock 29 or lower -> low
    expect(calculateStockStatus(29, 30)).toBe("low");
    expect(calculateStockStatus(0, 30)).toBe("low");
    expect(calculateStockStatus(-5, 30)).toBe("low");
  });

  it("should use INVENTORY_DEFAULTS.REORDER_POINT (30) if reorderPoint is null or undefined", () => {
    expect(calculateStockStatus(35, null)).toBe("high");
    expect(calculateStockStatus(30, null)).toBe("medium");
    expect(calculateStockStatus(25, null)).toBe("low");
  });
});
