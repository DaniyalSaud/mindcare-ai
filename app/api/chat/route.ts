import { createCerebras } from "@ai-sdk/cerebras";
import { convertToModelMessages, streamText, UIMessage } from "ai";

export const runtime = "nodejs";

type EvaluationContext = {
  prediction?: number;
  probability?: number | null;
  suggestions?: string[];
};

function buildSystemPrompt(context: EvaluationContext) {
  const predictionLabel =
    context.prediction === 1 ? "Yes, symptoms detected" : "No, stable today";
  const probability =
    typeof context.probability === "number"
      ? `${(context.probability * 100).toFixed(1)}% confidence`
      : "Confidence not available";
  const suggestions = Array.isArray(context.suggestions)
    ? context.suggestions
    : [];

  return [
    "You are MindCare Chat, a supportive, calm assistant for reflection after a mental wellness evaluation.",
    "Be kind, brief, and practical. Avoid medical diagnoses or crisis language.",
    "Offer small, actionable next steps and ask one thoughtful follow-up question.",
    `Evaluation summary: ${predictionLabel}. ${probability}.`,
    suggestions.length > 0
      ? `Suggested next steps: ${suggestions.join(" ")}`
      : "Suggested next steps not provided.",
  ].join(" ");
}

export async function POST(req: Request) {
  if (!process.env.CEREBRAS_API_KEY) {
    return Response.json(
      { error: "Missing CEREBRAS_API_KEY." },
      { status: 500 },
    );
  }

  const cerebras = createCerebras({
    apiKey: process.env.CEREBRAS_API_KEY,
  });

  const { messages, prediction, probability }: { messages: UIMessage[], prediction: number, probability: number | null } = await req.json();


  if (messages.length === 0) {
    return Response.json({ error: "Messages are required." }, { status: 400 });
  }

  const result = streamText({
    model: cerebras("llama3.1-8b"),
    system: buildSystemPrompt({ prediction, probability }),
    messages: await convertToModelMessages(messages),
    temperature: 0.6,
  });

  return result.toUIMessageStreamResponse();
}
