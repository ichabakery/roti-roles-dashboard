
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import LoginForm from "@/components/auth/LoginForm";
import { useAuth } from "@/contexts/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();

  // Redirect if user is already logged in
  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  // Demo user info
  const validDemoUser = {
    role: "Pemilik (Owner)",
    email: "owner@icha.com",
  };

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-primary mb-2">Icha Bakery</h1>
          <p className="text-muted-foreground">Sistem Manajemen Icha Bakery</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Selamat Datang</CardTitle>
            <CardDescription>
              Masuk untuk mengakses sistem operasional
            </CardDescription>
          </CardHeader>

          <CardContent>
            <LoginForm
              email={email}
              setEmail={setEmail}
              onSuccess={() => {}}
            />
          </CardContent>

          <CardFooter className="flex flex-col">
            <div className="w-full text-center">
              <p className="text-sm font-medium mb-2">Akun Demo untuk Testing:</p>
              <div className="grid grid-cols-1 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEmail(validDemoUser.email);
                  }}
                  className="text-xs justify-between"
                >
                  <span>{validDemoUser.role}</span>
                  <span className="text-muted-foreground">
                    {validDemoUser.email}
                  </span>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Klik untuk mengisi email secara otomatis
              </p>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Login;
