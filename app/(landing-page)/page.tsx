export default function Home() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0">
        <div className="absolute -top-36 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[140px]" />
        <div className="absolute -right-40 top-32 h-[420px] w-[420px] rounded-full bg-blue-400/10 blur-[140px]" />
        <div className="absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-slate-800/60 blur-[160px]" />
      </div>

      <section className="relative mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 pb-16 pt-20 sm:pb-24 lg:pt-28">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-200/80">
              MindCare AI
            </p>
            <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Calm your mind, measure your progress, and move forward with
              clarity.
            </h1>
            <p className="text-pretty text-base text-slate-200/90 sm:text-lg">
              MindCare AI turns your daily signals into an actionable mental
              wellness score. Get tailored insights, track stressors, and spot
              early warning signs without sacrificing privacy.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:bg-blue-400">
                Start your evaluation
              </button>
              <button className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 transition hover:border-white/40 hover:text-white">
                See how it works
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300/80">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-blue-300" />
                Offline-first predictions
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-blue-200" />
                Clinically inspired questions
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-blue-100" />
                Privacy by design
              </div>
            </div>
          </div>
          <div className="relative w-full max-w-xl">
            <div className="absolute -inset-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur" />
            <div className="relative rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-[0_30px_80px_-60px_rgba(59,130,246,0.8)]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-blue-200/80">
                    Today
                  </p>
                  <h3 className="text-2xl font-semibold">MindCare Snapshot</h3>
                </div>
                <span className="rounded-full border border-blue-300/40 bg-blue-300/10 px-3 py-1 text-xs font-semibold text-blue-200">
                  Calm Trend
                </span>
              </div>
              <div className="mt-6 grid gap-4">
                {[
                  { label: "Stress Load", value: "38%", color: "bg-blue-500" },
                  { label: "Sleep Quality", value: "7.2/10", color: "bg-blue-400" },
                  { label: "Focus Recovery", value: "82%", color: "bg-blue-300" },
                ].map((item) => (
                  <div key={item.label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm text-slate-200">
                      <span>{item.label}</span>
                      <span className="font-semibold text-white">
                        {item.value}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div
                        className={`h-2 rounded-full ${item.color}`}
                        style={{
                          width:
                            item.label === "Stress Load"
                              ? "38%"
                              : item.label === "Sleep Quality"
                              ? "72%"
                              : "82%",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200/90">
                <p className="font-semibold text-white">Next best action</p>
                <p className="mt-2">
                  Try a 4-minute breathing reset after your next meeting to
                  improve focus recovery.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 text-center sm:grid-cols-3">
          {[
            { value: "2 min", label: "Daily check-in" },
            { value: "92%", label: "User trust score" },
            { value: "24/7", label: "Offline availability" },
          ].map((stat) => (
            <div key={stat.label} className="space-y-2">
              <p className="text-3xl font-semibold text-white">{stat.value}</p>
              <p className="text-sm text-slate-300/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-6xl px-6 pb-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200/80">
              Why MindCare
            </p>
            <h2 className="text-balance text-3xl font-semibold sm:text-4xl">
              A smarter companion for mental wellness, designed to feel human.
            </h2>
            <p className="text-slate-200/80">
              We combine behavioral science with a lightweight AI model you can
              run offline. Every answer you give shapes a clearer, calmer path
              forward.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Private by default",
                  text: "Your evaluation runs locally. No data leaves your device without consent.",
                },
                {
                  title: "Evidence-aligned",
                  text: "Questions mirror clinically validated signals used in research.",
                },
                {
                  title: "Actionable insights",
                  text: "Get suggestions you can apply in minutes, not generic advice.",
                },
                {
                  title: "Progress tracking",
                  text: "Spot trends early and celebrate the small wins.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-base font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-slate-200/80">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-300/70">
                Live Insight
              </p>
              <p className="mt-4 text-lg font-semibold">
                “Your stress spikes after long study blocks.”
              </p>
              <p className="mt-2 text-sm text-slate-200/80">
                Try the 50/10 rhythm and see how your mood stabilizes in 3 days.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-300/70">
                Weekly Trend
              </p>
              <div className="mt-4 flex items-end gap-3">
                {[38, 54, 42, 66, 58, 74].map((height, index) => (
                  <div
                    key={`${height}-${index}`}
                    className="flex h-24 w-6 items-end"
                  >
                    <div
                      className="w-full rounded-full bg-blue-300/80"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                ))}
              </div>
              <p className="mt-3 text-sm text-slate-200/70">
                Calm hours increased 12% this week.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-6xl px-6 pb-24">
        <div className="grid gap-8 rounded-[32px] border border-white/10 bg-white/5 p-8 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Answer gently",
              text: "Respond to thoughtful prompts designed to surface early signals.",
            },
            {
              step: "02",
              title: "See your score",
              text: "Get a clear snapshot of your mental load in seconds.",
            },
            {
              step: "03",
              title: "Act with clarity",
              text: "Receive a focused action plan tailored to your responses.",
            },
          ].map((item) => (
            <div key={item.step} className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300/70">
                {item.step}
              </p>
              <p className="text-xl font-semibold text-white">{item.title}</p>
              <p className="text-sm text-slate-200/80">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-6xl px-6 pb-28">
        <div className="flex flex-col items-start gap-8 rounded-[32px] border border-white/10 bg-white/5 p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200/80">
              Ready to begin
            </p>
            <h3 className="text-3xl font-semibold">
              Start with a 2-minute evaluation and keep your data offline.
            </h3>
            <p className="text-sm text-slate-200/80">
              MindCare AI supports your daily mental check-ins without pushing
              your data to the cloud.
            </p>
          </div>
          <button className="rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:bg-blue-400">
            Launch evaluation
          </button>
        </div>
      </section>
    </main>
  );
}
