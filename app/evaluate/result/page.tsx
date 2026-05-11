import Link from "next/link";
import { savePrediction } from "../actions";
import Chatbot from "@/components/Chatbot";

type ResultPageProps = {
  searchParams: Promise<{
    prediction?: string;
    probability?: string;
  }>;
};

const suggestionsYes = [
  "Set a 10-minute wind-down alarm before sleep to lower late-night stress.",
  "Try a 4-7-8 breathing cycle twice a day for one week.",
  "Split long study/work blocks into 45/10 intervals to protect focus.",
  "Reach out to a trusted friend or counselor and share how you are feeling.",
];

const suggestionsNo = [
  "Keep your current routine and protect your sleep schedule.",
  "Plan one relaxing activity this week to sustain balance.",
  "Track mood changes after high-pressure days to spot patterns early.",
  "Use a short breathing reset before stressful tasks.",
];

const mockMessages = [
  {
    from: "assistant",
    text: "Hi, I am MindCare Chat. I can help you reflect on your results.",
  },
  {
    from: "assistant",
    text: "What is one thing that felt heavy this week?",
  },
  {
    from: "user",
    text: "Work pressure has been a lot lately.",
  },
  {
    from: "assistant",
    text: "Thanks for sharing. Would you like a quick plan to pace your day?",
  },
];

export default async function ResultPage({ searchParams }: ResultPageProps) {
  // Await the searchParams Promise
  const params = await searchParams;
  
  // Handle both string and array values from searchParams
  const predictionRaw = params?.prediction;
  const probabilityRaw = params?.probability;
  
  const predictionStr = Array.isArray(predictionRaw) ? predictionRaw[0] : predictionRaw;
  const probabilityStr = Array.isArray(probabilityRaw) ? probabilityRaw[0] : probabilityRaw;
  
  const prediction = predictionStr ? Number(predictionStr) : 0;
  const probability = probabilityStr ? Number(probabilityStr) : null;

  console.log("Result page - Raw searchParams:", params);
  console.log("Result page - prediction (raw):", predictionStr);
  console.log("Result page - prediction (converted):", prediction);
  console.log("Result page - prediction === 1:", prediction === 1);
  console.log("Result page - isDepressed should be:", prediction === 1);

  // Save prediction to database
  const saveResult = await savePrediction(prediction, probability);
  if (!saveResult.ok) {
    console.error("Failed to save prediction:", saveResult.error);
  }

  const isDepressed = prediction === 1;
  const suggestionList = isDepressed ? suggestionsYes : suggestionsNo;

  return (
    <main className="min-h-screen px-6 py-4 text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <header className="flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-200/70">
              MindCare AI
            </p>
            <h1 className="text-3xl font-semibold sm:text-4xl">
              Evaluation results
            </h1>
            <p className="text-sm text-neutral-300/90">
              Results are calculated locally and never leave your device.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/evaluate"
              className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white/90 transition hover:border-white/40"
            >
              Run another check
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full bg-blue-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-400"
            >
              Go to dashboard
            </Link>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div
              className={`rounded-3xl border-2 p-8 shadow-2xl transition-all duration-300 ${
                isDepressed
                  ? "border-amber-400/40 bg-gradient-to-br from-amber-950/60 via-neutral-900/40 to-neutral-900/60 shadow-amber-500/20"
                  : "border-emerald-400/40 bg-gradient-to-br from-emerald-950/60 via-neutral-900/40 to-neutral-900/60 shadow-emerald-500/20"
              }`}
            >
              <div className="flex flex-col gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-neutral-300/80">
                    Your Prediction
                  </p>
                  <p
                    className={`mt-4 text-4xl font-bold leading-tight ${
                      isDepressed
                        ? "bg-gradient-to-r from-amber-200 to-amber-100 bg-clip-text text-transparent"
                        : "bg-gradient-to-r from-emerald-200 to-emerald-100 bg-clip-text text-transparent"
                    }`}
                  >
                    {isDepressed ? "Yes, symptoms detected" : "No, stable today"}
                  </p>
                  <p className="mt-4 text-sm text-neutral-300/90">
                    This is not a diagnosis. Consider professional support if
                    you need it.
                  </p>
                </div>
                <div
                  className={`rounded-2xl border px-5 py-4 text-center backdrop-blur-sm ${
                    isDepressed
                      ? "border-amber-400/60 bg-amber-500/15"
                      : "border-emerald-400/60 bg-emerald-500/15"
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.25em] opacity-80">
                    Status
                  </p>
                  <p
                    className={`mt-3 text-2xl font-bold ${
                      isDepressed ? "text-amber-100" : "text-emerald-100"
                    }`}
                  >
                    {isDepressed ? "Needs care" : "Steady"}
                  </p>
                  {probability !== null && !Number.isNaN(probability) && (
                    <p className="mt-2 text-xs text-neutral-200/80">
                      {(probability * 100).toFixed(1)}% confidence
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-neutral-800/70 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200/70">
                  Suggested next steps
                </p>
                <span className="text-xs text-neutral-400">4 suggestions</span>
              </div>
              <div className="mt-4 grid gap-3">
                {suggestionList.map((item, index) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-neutral-900/70 px-4 py-3"
                  >
                    <span className="mt-0.5 text-xs font-semibold text-blue-200/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm text-neutral-200/90">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Chatbot/>
        </section>
      </div>
    </main>
  );
}
