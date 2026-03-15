import { redirect } from "next/navigation";

import { Navbar } from "@/components/navbar";
import { SignupForm } from "@/components/SignupForm";
import { getSessionUser } from "@/lib/auth";

export default async function SignupPage() {
  const user = await getSessionUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen pb-16">
      <Navbar />

      <section className="shell py-8 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-[0.98fr_1.02fr]">
          <SignupForm />

          <div className="surface-card-dark p-6 sm:p-8">
            <span className="pill-dark">Launch faster</span>
            <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.02] text-white">
              Build your first AI campaign workspace in minutes
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Create an account, generate premium marketing strategy, and build out a
              Firestore-backed campaign library that feels product-ready on day one.
            </p>

            <div className="mt-8 grid gap-4">
              {[
                "Instant campaign drafts for small business briefs",
                "Structured outputs rendered into premium result cards",
                "A clean dashboard that showcases momentum immediately",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-[24px] border border-white/12 bg-white/8 px-5 py-5"
                >
                  <div className="eyebrow-number bg-white/12 text-white">{`0${index + 1}`}</div>
                  <p className="pt-1 text-sm leading-7 text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
