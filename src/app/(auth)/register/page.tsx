import type { Metadata } from "next";
import GuestGuard from "@/components/shared/GuestGuard";
import RegisterForm from "@/components/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create your Inkwell account to start writing and sharing stories.",
};

export default function RegisterPage() {
  return (
    <GuestGuard>
      <RegisterForm />
    </GuestGuard>
  );
}
