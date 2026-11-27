import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock supabase client
vi.mock("@/integrations/supabase/client", () => {
  return {
    supabase: {
      from: vi.fn(),
    },
  };
});

// Mock feature flags
vi.mock("@/utils/featureFlags", () => ({
  FEATURE_FLAGS: {
    ALLOW_NEGATIVE_STOCK_OVERRIDE: false,
    INVENTORY_SIMPLE_V1: true,
  },
}));

import { supabase } from "@/integrations/supabase/client";
import { validateProductStock, validateCartStock } from "./stockValidationV1Service";

describe("StockValidationV1Service - P0 Stock Boundary Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should pass validation when available stock is greater than or equal to required quantity", async () => {
    const mockMaybeSingle = vi.fn().mockResolvedValue({
      data: { quantity: 15 },
      error: null,
    });

    const mockEqBranch = vi.fn().mockReturnValue({ maybeSingle: mockMaybeSingle });
    const mockEqProduct = vi.fn().mockReturnValue({ eq: mockEqBranch });
    const mockSelect = vi.fn().mockReturnValue({ eq: mockEqProduct });
    (supabase.from as any).mockReturnValue({ select: mockSelect });

    const result = await validateProductStock("prod-1", "branch-1", 10);

    expect(result.isValid).toBe(true);
    expect(result.availableStock).toBe(15);
    expect(result.message).toContain("Stok mencukupi");
  });

  it("should fail validation and report deficit when available stock is less than required quantity", async () => {
    const mockMaybeSingle = vi.fn().mockResolvedValue({
      data: { quantity: 4 },
      error: null,
    });

    const mockEqBranch = vi.fn().mockReturnValue({ maybeSingle: mockMaybeSingle });
    const mockEqProduct = vi.fn().mockReturnValue({ eq: mockEqBranch });
    const mockSelect = vi.fn().mockReturnValue({ eq: mockEqProduct });
    (supabase.from as any).mockReturnValue({ select: mockSelect });

    const result = await validateProductStock("prod-1", "branch-1", 10);

    expect(result.isValid).toBe(false);
    expect(result.availableStock).toBe(4);
    expect(result.canOverride).toBe(false);
    expect(result.message).toContain("Stok tidak mencukupi");
    expect(result.message).toContain("Kekurangan: 6");
  });

  it("should treat missing inventory row as 0 stock and fail if quantity > 0", async () => {
    const mockMaybeSingle = vi.fn().mockResolvedValue({
      data: null,
      error: null,
    });

    const mockEqBranch = vi.fn().mockReturnValue({ maybeSingle: mockMaybeSingle });
    const mockEqProduct = vi.fn().mockReturnValue({ eq: mockEqBranch });
    const mockSelect = vi.fn().mockReturnValue({ eq: mockEqProduct });
    (supabase.from as any).mockReturnValue({ select: mockSelect });

    const result = await validateProductStock("prod-nonexistent", "branch-1", 5);

    expect(result.isValid).toBe(false);
    expect(result.availableStock).toBe(0);
    expect(result.message).toContain("Kekurangan: 5");
  });

  it("should validate an entire cart and flag all deficit items", async () => {
    const mockIn = vi.fn().mockResolvedValue({
      data: [
        { product_id: "p1", quantity: 10 },
        { product_id: "p2", quantity: 2 },
      ],
      error: null,
    });

    const mockEqBranch = vi.fn().mockReturnValue({ in: mockIn });
    const mockSelect = vi.fn().mockReturnValue({ eq: mockEqBranch });
    (supabase.from as any).mockReturnValue({ select: mockSelect });

    const cart = [
      { productId: "p1", productName: "Roti Cokelat", quantity: 5 },
      { productId: "p2", productName: "Roti Keju", quantity: 8 },
    ];

    const result = await validateCartStock(cart, "branch-1");

    expect(result.isValid).toBe(false);
    expect(result.issues).toHaveLength(1);
    expect(result.issues[0].productName).toBe("Roti Keju");
    expect(result.issues[0].deficit).toBe(6);
  });
});
