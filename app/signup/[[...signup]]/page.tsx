import { SignUp } from "@clerk/nextjs";

export default function Signup() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-200/80">
            MindCare AI
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl">
            Create your calm baseline.
          </h1>
          <p className="text-pretty text-base text-slate-200/80 sm:text-lg">
            Join MindCare AI to track your mental wellness, spot patterns, and
            get gentle guidance tailored to you.
          </p>
          <div className="grid gap-4 text-sm text-slate-300/80">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-blue-300" />
              Start with a 2-minute evaluation
            </div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-blue-200" />
              Keep results private and offline
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_-40px_rgba(59,130,246,0.7)]">
            <SignUp
              signInUrl="/sign-in"
              fallbackRedirectUrl="/dashboard"
              signInFallbackRedirectUrl="/dashboard"
              appearance={{
                elements: {
                  card: "bg-transparent shadow-none",
                  headerTitle: "text-white",
                  headerSubtitle: "text-slate-300",
                  socialButtonsBlockButton:
                    "border border-white/10 hover:border-white/30 text-white",
                  dividerLine: "bg-white/10",
                  dividerText: "text-slate-400",
                  formFieldLabel: "text-slate-300",
                  formFieldInput:
                    "bg-slate-900/60 border border-white/10 text-white focus:border-blue-400",
                  formButtonPrimary:
                    "bg-blue-500 hover:bg-blue-400 text-white shadow-none",
                  footerActionText: "text-slate-400",
                  footerActionLink: "text-blue-300 hover:text-blue-200",
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
