import type { Metadata } from "next";
import GuestGuard from "@/components/shared/GuestGuard";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to Inkwell to access your stories and posts.",
};

export default function LoginPage() {
  return (
    <GuestGuard>
      <LoginForm />
    </GuestGuard>
  );
}
