"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAuth } from "@/components/AuthProvider";

export function NavbarAuthActions() {
  const router = useRouter();
  const { authAvailable, loading, logout, user } = useAuth();

  if (loading) {
    return (
      <div className="hidden items-center gap-3 sm:flex">
        <span className="v2-button-secondary opacity-60">Loading...</span>
      </div>
    );
  }

  if (!authAvailable) {
    return (
      <div className="hidden items-center gap-3 sm:flex">
        <span className="v2-button-secondary opacity-70">Firebase setup needed</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="hidden items-center gap-3 sm:flex">
        <Link href="/login" className="v2-button-secondary">
          Login
        </Link>
        <Link href="/signup" className="v2-button">
          Start free
        </Link>
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-3 sm:flex">
      <Link href="/dashboard" className="v2-button-secondary">
        Dashboard
      </Link>
      <button
        type="button"
        className="v2-button"
        onClick={async () => {
          await logout();
          router.push("/");
          router.refresh();
        }}
      >
        Sign out
      </button>
    </div>
  );
}
