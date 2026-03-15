export default function GenerateLoading() {
  return (
    <main className="shell py-8 sm:py-10">
      <div className="space-y-6">
        <section className="studio-stage relative overflow-hidden p-6 sm:p-8 xl:p-10">
          <div className="grid gap-8 xl:grid-cols-[1.02fr_0.98fr]">
            <div>
              <div className="skeleton-block h-6 w-28" />
              <div className="skeleton-block mt-6 h-14 w-[78%]" />
              <div className="skeleton-block mt-3 h-14 w-[62%]" />
              <div className="skeleton-block mt-6 h-4 w-[92%]" />
              <div className="skeleton-block mt-3 h-4 w-[84%]" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="studio-note-card min-h-[220px] sm:col-span-2 p-5">
                <div className="skeleton-block h-4 w-28" />
                <div className="skeleton-block mt-5 h-10 w-[88%]" />
                <div className="mt-5 flex flex-wrap gap-2">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <div key={index} className="skeleton-block h-8 w-24 rounded-full" />
                  ))}
                </div>
              </div>
              <div className="studio-note-card p-5">
                <div className="skeleton-block h-4 w-24" />
                <div className="skeleton-block mt-5 h-8 w-[72%]" />
                <div className="skeleton-block mt-3 h-4 w-full" />
              </div>
              <div className="studio-note-card p-5">
                <div className="skeleton-block h-4 w-24" />
                <div className="skeleton-block mt-5 h-10 w-20" />
                <div className="skeleton-block mt-3 h-4 w-[88%]" />
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
          <aside className="space-y-6">
            <div className="studio-rail p-6 sm:p-8">
              <div className="skeleton-block h-5 w-36" />
              <div className="skeleton-block mt-5 h-10 w-[82%]" />
              <div className="mt-6 space-y-4">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="studio-output-card p-4">
                    <div className="skeleton-block h-4 w-32" />
                    <div className="skeleton-block mt-3 h-4 w-full" />
                    <div className="skeleton-block mt-2 h-4 w-[88%]" />
                  </div>
                ))}
              </div>
            </div>

            <div className="studio-rail-dark p-6 sm:p-8">
              <div className="skeleton-block h-5 w-40" />
              <div className="skeleton-block mt-5 h-10 w-[70%]" />
              <div className="mt-6 space-y-4">
                {Array.from({ length: 2 }).map((_, index) => (
                  <div key={index} className="studio-output-card-dark p-4">
                    <div className="skeleton-block h-4 w-28" />
                    <div className="skeleton-block mt-3 h-4 w-full" />
                    <div className="skeleton-block mt-2 h-4 w-[76%]" />
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            <div className="studio-canvas p-6 sm:p-8">
              <div className="skeleton-block h-5 w-28" />
              <div className="skeleton-block mt-5 h-10 w-[58%]" />
              <div className="skeleton-block mt-4 h-4 w-[92%]" />
            </div>

            <div className="studio-form-shell p-8">
              <div className="skeleton-block h-5 w-28" />
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index}>
                    <div className="skeleton-block h-4 w-24" />
                    <div className="skeleton-block mt-3 h-[52px] w-full rounded-[22px]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
