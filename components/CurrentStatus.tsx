import React from 'react'

interface CurrentStatusProps {
  lastPrediction?: {
    date: string;
    prediction: number;
    probability: number;
  }
}

export default function CurrentStatusCard({ lastPrediction }: CurrentStatusProps) {
  const defaultPrediction = {
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    prediction: 0,
    probability: 0.88,
  }

  const data = lastPrediction || defaultPrediction
  const isStable = data.prediction === 0
  const status = isStable ? "Stable" : "Needs care"

  return (
    <div className="rounded-2xl border border-white/10 bg-neutral-900/70 p-8">
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200/70">
            Current Status
          </p>
          <p
            className={`mt-4 text-3xl font-bold ${
              isStable ? "text-emerald-100" : "text-amber-100"
            }`}
          >
            {status}
          </p>
          <p className="mt-2 text-sm text-neutral-300/90">
            Last check: {data.date}
          </p>
        </div>

        <div
          className={`rounded-xl border p-4 ${
            isStable
              ? "border-emerald-400/30 bg-emerald-500/10"
              : "border-amber-400/30 bg-amber-500/10"
          }`}
        >
          <p
            className={`text-xs uppercase tracking-[0.25em] ${
              isStable ? "text-emerald-200/80" : "text-amber-200/80"
            }`}
          >
            Confidence Level
          </p>
          <div className="mt-3 flex items-end gap-2">
            <p
              className={`text-2xl font-bold ${
                isStable ? "text-emerald-100" : "text-amber-100"
              }`}
            >
              {(Number(data.probability) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-neutral-300/70">
              {isStable ? "No symptoms detected" : "Symptoms detected"}
            </p>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-neutral-700">
            <div
              className={`h-full rounded-full ${
                isStable
                  ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                  : "bg-gradient-to-r from-amber-500 to-amber-400"
              }`}
              style={{ width: `${Number(data.probability) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
