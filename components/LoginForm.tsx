"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter, useSearchParams } from "next/navigation";

import { useAuth } from "@/components/AuthProvider";
import { syncSessionCookie } from "@/lib/auth/client";
import { formatFirebaseAuthError } from "@/lib/firebase/auth-errors";
import { getClientAuth } from "@/lib/firebase";

interface FormErrorState {
  message: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { authAvailable, authError, loading, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorState, setErrorState] = useState<FormErrorState | null>(null);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/dashboard");
    }
  }, [loading, router, user]);

  useEffect(() => {
    const queryEmail = searchParams.get("email");

    if (queryEmail) {
      setEmail(queryEmail);
    }
  }, [searchParams]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!authAvailable) {
      setErrorState({
        message: authError || "Firebase Auth is not configured.",
      });
      return;
    }

    setIsSubmitting(true);
    setErrorState(null);

    try {
      const credentials = await signInWithEmailAndPassword(
        getClientAuth(),
        email,
        password,
      );
      await syncSessionCookie(credentials.user);
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      setErrorState(formatFirebaseAuthError(error, "login", email));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="surface-card overflow-hidden p-0">
      <div className="border-b border-slate-200/70 px-6 py-6 sm:px-8">
        <span className="section-label">Sign in</span>
        <h2 className="mt-4 text-3xl font-semibold text-slate-950">Welcome back to AdSpark</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Access your protected workspace, saved campaigns, and premium generation flow.
        </p>
      </div>

      <form className="space-y-5 px-6 py-6 sm:px-8" onSubmit={handleSubmit}>
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Email</span>
          <input
            className="field"
            type="email"
            placeholder="you@business.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Password</span>
          <input
            className="field"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>

        {errorState ? (
          <div className="rounded-[20px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <p>{errorState.message}</p>
            {errorState.ctaHref && errorState.ctaLabel ? (
              <Link
                href={errorState.ctaHref}
                className="mt-3 inline-flex text-sm font-semibold text-rose-700 underline underline-offset-4"
              >
                {errorState.ctaLabel}
              </Link>
            ) : null}
          </div>
        ) : null}

        {!authAvailable ? (
          <div className="rounded-[20px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {authError}
          </div>
        ) : null}

        <button
          type="submit"
          className="primary-button w-full"
          disabled={isSubmitting || !authAvailable}
        >
          {isSubmitting ? "Signing in..." : "Continue to dashboard"}
        </button>
      </form>

      <div className="border-t border-slate-200/70 px-6 py-5 sm:px-8">
        <Link href="/signup" className="secondary-button w-full">
          Create a new account
        </Link>
        <p className="mt-4 text-sm leading-7 text-slate-500">
          Email/password auth runs through Firebase and keeps your saved campaign history
          private to your account.
        </p>
      </div>
    </div>
  );
}
