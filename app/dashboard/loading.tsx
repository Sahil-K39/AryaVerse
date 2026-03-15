export default function DashboardLoading() {
  return (
    <main className="shell py-8 sm:py-10">
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="space-y-6">
          <div className="surface-card-dark p-6">
            <div className="skeleton-block h-4 w-24" />
            <div className="skeleton-block mt-5 h-10 w-[82%]" />
            <div className="skeleton-block mt-4 h-4 w-full" />
            <div className="skeleton-block mt-3 h-4 w-[88%]" />
          </div>
          <div className="surface-card p-4">
            <div className="skeleton-block h-12 w-full" />
            <div className="skeleton-block mt-3 h-12 w-full" />
          </div>
        </aside>

        <div className="space-y-6">
          <div className="surface-card-dark p-8">
            <div className="skeleton-block h-5 w-24" />
            <div className="skeleton-block mt-5 h-12 w-[54%]" />
            <div className="skeleton-block mt-4 h-4 w-[92%]" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="dashboard-metric-card">
                  <div className="skeleton-block h-4 w-20" />
                  <div className="skeleton-block mt-4 h-9 w-24" />
                  <div className="skeleton-block mt-3 h-3 w-28" />
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="feature-card p-6">
                <div className="skeleton-block h-4 w-24" />
                <div className="skeleton-block mt-5 h-8 w-[72%]" />
                <div className="skeleton-block mt-4 h-4 w-full" />
                <div className="skeleton-block mt-3 h-4 w-[82%]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
