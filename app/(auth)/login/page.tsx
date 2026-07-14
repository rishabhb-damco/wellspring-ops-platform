"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const loginSchema = z.object({
  email: z.string().email("Enter a valid work email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "sarah.jennings@wellspring.demo", password: "" },
  });

  const onSubmit = handleSubmit(async () => {
    await new Promise((r) => setTimeout(r, 500));
    toast.success("Signed in");
    router.push("/dashboard");
  });

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="flex-col items-start">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="h-7 w-7 rounded-md bg-brand text-white flex items-center justify-center font-bold text-sm">
            W
          </div>
          <CardTitle className="text-base">Wellspring Ops</CardTitle>
        </div>
        <CardDescription>Sign in to your operations workspace</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="flex flex-col gap-3.5">
          <div>
            <Label htmlFor="email">Work email</Label>
            <Input id="email" type="email" {...register("email")} />
            {errors.email && <p className="text-xs text-danger mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" {...register("password")} />
            {errors.password && (
              <p className="text-xs text-danger mt-1">{errors.password.message}</p>
            )}
          </div>
          <Button type="submit" className="mt-1 w-full" disabled={isSubmitting}>
            {isSubmitting ? "Signing in…" : "Sign in"}
          </Button>
          <p className="text-[11px] text-ink-faint text-center">
            Demo build — any password 6+ characters signs you in.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
