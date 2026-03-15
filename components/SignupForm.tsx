"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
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

export function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { authAvailable, authError, loading, user } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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
    setErrorState(null);

    if (!authAvailable) {
      setErrorState({
        message: authError || "Firebase Auth is not configured.",
      });
      return;
    }

    if (password !== confirmPassword) {
      setErrorState({
        message: "Passwords do not match.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const credentials = await createUserWithEmailAndPassword(
        getClientAuth(),
        email,
        password,
      );

      if (fullName.trim()) {
        await updateProfile(credentials.user, {
          displayName: fullName.trim(),
        });
      }

      await syncSessionCookie(credentials.user);
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      setErrorState(formatFirebaseAuthError(error, "signup", email));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="surface-card overflow-hidden p-0">
      <div className="border-b border-slate-200/70 px-6 py-6 sm:px-8">
        <span className="section-label">Create account</span>
        <h2 className="mt-4 text-3xl font-semibold text-slate-950">
          Start your premium campaign workspace
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Create your account and save polished AI-generated campaigns in a protected SaaS
          workspace.
        </p>
      </div>

      <form className="grid gap-5 px-6 py-6 sm:grid-cols-2 sm:px-8" onSubmit={handleSubmit}>
        <label className="space-y-2 sm:col-span-2">
          <span className="text-sm font-medium text-slate-700">Full name</span>
          <input
            className="field"
            placeholder="Alex Carter"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
          />
        </label>
        <label className="space-y-2 sm:col-span-2">
          <span className="text-sm font-medium text-slate-700">Work email</span>
          <input
            className="field"
            type="email"
            placeholder="alex@brand.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label className="space-y-2 sm:col-span-2">
          <span className="text-sm font-medium text-slate-700">Password</span>
          <input
            className="field"
            type="password"
            placeholder="Create a strong password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        <label className="space-y-2 sm:col-span-2">
          <span className="text-sm font-medium text-slate-700">Confirm password</span>
          <input
            className="field"
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
          />
        </label>

        {errorState ? (
          <div className="rounded-[20px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 sm:col-span-2">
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
          <div className="rounded-[20px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 sm:col-span-2">
            {authError}
          </div>
        ) : null}

        <button
          type="submit"
          className="primary-button w-full sm:col-span-2"
          disabled={isSubmitting || !authAvailable}
        >
          {isSubmitting ? "Creating account..." : "Start generating"}
        </button>
      </form>

      <div className="border-t border-slate-200/70 px-6 py-5 sm:px-8">
        <Link href="/login" className="secondary-button w-full">
          I already have an account
        </Link>
      </div>
    </div>
  );
}
