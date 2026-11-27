import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import AuthGuard from "./AuthGuard";
import * as AuthContextModule from "@/contexts/AuthContext";

// Helper to mock useAuth hook
const mockUseAuth = (authValues: Partial<ReturnType<typeof AuthContextModule.useAuth>>) => {
  vi.spyOn(AuthContextModule, "useAuth").mockReturnValue({
    user: null,
    supabaseUser: null,
    loading: false,
    login: vi.fn(),
    logout: vi.fn(),
    isAuthorized: (allowedRoles) => {
      if (!authValues.user) return false;
      return allowedRoles.includes(authValues.user.role);
    },
    refreshProfile: vi.fn(),
    ...authValues,
  });
};

describe("AuthGuard Component - RBAC Route Protection", () => {
  it("should show loading indicator when authentication status is loading", () => {
    mockUseAuth({ loading: true, user: null });

    const { container } = render(
      <MemoryRouter>
        <AuthGuard allowedRoles={["owner"]}>
          <div>Protected Content</div>
        </AuthGuard>
      </MemoryRouter>
    );

    expect(screen.queryByText("Protected Content")).not.toBeInTheDocument();
    expect(container.querySelector(".animate-spin")).toBeInTheDocument();
  });

  it("should redirect unauthenticated users to /login", () => {
    mockUseAuth({ loading: false, user: null });

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route
            path="/dashboard"
            element={
              <AuthGuard allowedRoles={["owner"]}>
                <div>Admin Content</div>
              </AuthGuard>
            }
          />
          <Route path="/login" element={<div>Halaman Login</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.queryByText("Admin Content")).not.toBeInTheDocument();
    expect(screen.getByText("Halaman Login")).toBeInTheDocument();
  });

  it("should allow access when user role is included in allowedRoles", () => {
    mockUseAuth({
      loading: false,
      user: {
        id: "usr-1",
        name: "Icha Owner",
        email: "owner@icha.com",
        role: "owner",
      },
    });

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route
            path="/dashboard"
            element={
              <AuthGuard allowedRoles={["owner", "admin_pusat"]}>
                <div>Dashboard Owner Content</div>
              </AuthGuard>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Dashboard Owner Content")).toBeInTheDocument();
  });

  it("should redirect 'kasir_cabang' to /cashier if attempting to access forbidden route", () => {
    mockUseAuth({
      loading: false,
      user: {
        id: "usr-2",
        name: "Kasir Cabang A",
        email: "kasir@icha.com",
        role: "kasir_cabang",
      },
    });

    render(
      <MemoryRouter initialEntries={["/users"]}>
        <Routes>
          <Route
            path="/users"
            element={
              <AuthGuard allowedRoles={["owner", "admin_pusat"]}>
                <div>Kelola Pengguna (Admin Only)</div>
              </AuthGuard>
            }
          />
          <Route path="/cashier" element={<div>Layar POS Kasir</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.queryByText("Kelola Pengguna (Admin Only)")).not.toBeInTheDocument();
    expect(screen.getByText("Layar POS Kasir")).toBeInTheDocument();
  });

  it("should redirect 'kurir' to /delivery if attempting to access forbidden route", () => {
    mockUseAuth({
      loading: false,
      user: {
        id: "usr-3",
        name: "Kurir Roti",
        email: "kurir@icha.com",
        role: "kurir",
      },
    });

    render(
      <MemoryRouter initialEntries={["/products"]}>
        <Routes>
          <Route
            path="/products"
            element={
              <AuthGuard allowedRoles={["owner", "admin_pusat"]}>
                <div>Katalog Produk Pusat</div>
              </AuthGuard>
            }
          />
          <Route path="/delivery" element={<div>Daftar Pengantaran Kurir</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.queryByText("Katalog Produk Pusat")).not.toBeInTheDocument();
    expect(screen.getByText("Daftar Pengantaran Kurir")).toBeInTheDocument();
  });
});
