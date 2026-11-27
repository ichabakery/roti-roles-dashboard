import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";

// Mock supabase client
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: vi.fn(),
  },
}));

// Mock useAuth
const mockUser = {
  id: "user-123",
  role: "kasir_cabang",
  name: "Kasir Test",
  email: "kasir@test.com",
};

let currentMockUser: any = mockUser;

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: () => ({
    user: currentMockUser,
  }),
}));

import { supabase } from "@/integrations/supabase/client";
import { useUserBranch } from "./useUserBranch";

describe("useUserBranch Hook - Multi-Branch Assignment Isolation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    currentMockUser = { ...mockUser };
  });

  it("should fetch assigned branch for kasir_cabang successfully", async () => {
    const mockMaybeSingle = vi.fn().mockResolvedValue({
      data: {
        branch_id: "branch-sby",
        branches: {
          id: "branch-sby",
          name: "Cabang Surabaya",
        },
      },
      error: null,
    });

    const mockEq = vi.fn().mockReturnValue({ maybeSingle: mockMaybeSingle });
    const mockSelect = vi.fn().mockReturnValue({ eq: mockEq });
    (supabase.from as any).mockReturnValue({ select: mockSelect });

    const { result } = renderHook(() => useUserBranch());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.userBranch).toEqual({
      branchId: "branch-sby",
      branchName: "Cabang Surabaya",
    });
  });

  it("should NOT fetch branch data if user role is not kasir_cabang (e.g. owner or admin)", async () => {
    currentMockUser = {
      id: "owner-1",
      role: "owner",
      name: "Owner Toko",
      email: "owner@test.com",
    };

    const { result } = renderHook(() => useUserBranch());

    expect(result.current.userBranch).toEqual({});
    expect(supabase.from).not.toHaveBeenCalled();
  });

  it("should handle user without assigned branch gracefully", async () => {
    const mockMaybeSingle = vi.fn().mockResolvedValue({
      data: null,
      error: null,
    });

    const mockEq = vi.fn().mockReturnValue({ maybeSingle: mockMaybeSingle });
    const mockSelect = vi.fn().mockReturnValue({ eq: mockEq });
    (supabase.from as any).mockReturnValue({ select: mockSelect });

    const { result } = renderHook(() => useUserBranch());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.userBranch).toEqual({});
  });
});
