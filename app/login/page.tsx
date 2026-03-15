import { redirect } from "next/navigation";

import { LoginForm } from "@/components/LoginForm";
import { Navbar } from "@/components/navbar";
import { getSessionUser } from "@/lib/auth";

export default async function LoginPage() {
  const user = await getSessionUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen pb-16">
      <Navbar />

      <section className="shell py-8 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-[1.04fr_0.96fr]">
          <div className="surface-card-dark p-6 sm:p-8">
            <span className="pill-dark">Protected workspace</span>
            <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.02] text-white">
              Log back in and keep your campaign machine moving
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Firebase Auth unlocks your saved strategies, private dashboard, and premium
              generation flow without friction.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/12 bg-white/8 p-5">
                <p className="text-sm font-medium text-slate-300">Private campaign history</p>
                <p className="mt-2 text-3xl font-semibold text-white">Firestore</p>
              </div>
              <div className="rounded-[24px] border border-white/12 bg-white/8 p-5">
                <p className="text-sm font-medium text-slate-300">Protected routes</p>
                <p className="mt-2 text-3xl font-semibold text-white">Dashboard + Generate</p>
              </div>
            </div>
          </div>

          <LoginForm />
        </div>
      </section>
    </main>
  );
}
