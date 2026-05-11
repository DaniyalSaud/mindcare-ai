import React from 'react'

interface PredictionItem {
  id: string;
  date: Date | string;
  prediction: number;
  probability: number;
}

interface HistoryProps {
  predictions?: PredictionItem[]
}

export default function HistoryCard({ predictions = [] }: HistoryProps) {
  const mockPredictions: PredictionItem[] = [
    {
      id: '1',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      prediction: 0,
      probability: 0.88,
    },
    {
      id: '2',
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      prediction: 1,
      probability: 0.72,
    },
    {
      id: '3',
      date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      prediction: 0,
      probability: 0.85,
    },
    {
      id: '4',
      date: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
      prediction: 0,
      probability: 0.91,
    },
  ]

  const displayPredictions = predictions.length > 0 ? predictions : mockPredictions

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-neutral-900/70 p-8 flex flex-col">
      <div className="space-y-4 flex-1 flex flex-col">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200/70">
            Evaluation History
          </p>
          <p className="mt-1 text-sm text-neutral-300/80">
            All predictions
          </p>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {displayPredictions.map((item) => {
            const isStable = item.prediction === 0
            const status = isStable ? "Stable" : "Needs care"
            const confidence = Math.round(Number(item.probability) * 100)

            return (
              <div
                key={item.id}
                className={`flex items-center justify-between rounded-xl border p-4 transition ${
                  isStable
                    ? "border-emerald-400/30 bg-emerald-500/5"
                    : "border-amber-400/30 bg-amber-500/5"
                }`}
              >
                <div className="flex-1">
                  <p className="text-sm font-semibold text-neutral-100">
                    {status}
                  </p>
                  <p className="text-xs text-neutral-400">
                    {formatDate(item.date)}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-lg font-bold ${
                      isStable ? "text-emerald-100" : "text-amber-100"
                    }`}
                  >
                    {confidence}%
                  </p>
                  <p className="text-xs text-neutral-400">
                    confidence
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
