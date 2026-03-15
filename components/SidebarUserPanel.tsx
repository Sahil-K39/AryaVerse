"use client";

import { useRouter } from "next/navigation";

import { useAuth } from "@/components/AuthProvider";

export function SidebarUserPanel() {
  const router = useRouter();
  const { authAvailable, authError, loading, logout, user } = useAuth();

  return (
    <div className="surface-card p-5">
      <span className="section-label">Account</span>
      <p className="mt-4 text-sm font-semibold text-slate-900">
        {loading
          ? "Checking session..."
          : authAvailable
            ? user?.email || "Authenticated user"
            : "Firebase setup required"}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        {authAvailable
          ? "Protected Firebase session active for campaign generation and saved history."
          : authError ||
            "Add your public Firebase web config in .env.local, then restart the app."}
      </p>
      <button
        type="button"
        className="secondary-button mt-5 w-full"
        disabled={loading || !authAvailable}
        onClick={async () => {
          await logout();
          router.push("/login");
          router.refresh();
        }}
      >
        {authAvailable ? "Sign out" : "Auth unavailable"}
      </button>
    </div>
  );
}
