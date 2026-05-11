"use server";

import "server-only";
import fs from "node:fs";
import path from "node:path";
import * as ort from "onnxruntime-node";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { db } from "@/db/connection";
import { profile } from "@/db/schema/profile";
import { prediction } from "@/db/schema/prediction";

type EvaluateInput = {
  profession: string;
  degree: string;
  age: string;
  sleep_duration: string;
  dietary_habits: string;
  family_history: string;
  suicidal_thoughts: string;
  academic_pressure: string;
  work_pressure: string;
  job_satisfaction: string;
  study_satisfaction: string;
  work_study_hours: string;
  financial_stress: string;
  cgpa: string;
};

type EvaluateResult = {
  ok: boolean;
  prediction?: number;
  probability?: number;
  error?: string;
};

let sessionPromise: Promise<ort.InferenceSession> | null = null;

function resolveModelPath() {
  const candidates = [
    path.join(process.cwd(), "models", "mindcare_pipeline.onnx"),
    path.join(process.cwd(), "mindcare_pipeline.onnx"),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  const error = [
    "Model file not found. Checked:",
    ...candidates.map((candidate) => `- ${candidate}`),
  ].join("\n");

  throw new Error(error);
}

async function getSession() {
  if (!sessionPromise) {
    const modelPath = resolveModelPath();
    sessionPromise = ort.InferenceSession.create(modelPath);
  }

  return sessionPromise;
}

function toFloatTensor(value: string) {
  const parsed = Number(value);
  return new ort.Tensor("float32", [parsed], [1, 1]);
}

function toStringTensor(value: string) {
  return new ort.Tensor("string", [value], [1, 1]);
}

function pickInputName(
  available: Set<string>,
  primary: string,
  aliases: string[],
) {
  if (available.has(primary)) return primary;
  for (const alias of aliases) {
    if (available.has(alias)) return alias;
  }
  return null;
}

function readTensorData(output: ort.Tensor | undefined) {
  if (!output || !("data" in output)) return null;
  const data = output.data as unknown;
  if (Array.isArray(data)) return data;
  if (ArrayBuffer.isView(data)) return Array.from(data as ArrayLike<number>);
  return null;
}

function readLabel(outputMap: ort.InferenceSession.OnnxValueMap) {
  const preferred = ["output_label", "label", "predicted_label"];
  for (const key of preferred) {
    const values = readTensorData(outputMap[key] as ort.Tensor | undefined);
    if (values && values.length > 0) {
      const value = values[0];
      if (typeof value === "bigint") return Number(value);
      if (typeof value === "number") return value;
    }
  }

  for (const key of Object.keys(outputMap)) {
    const values = readTensorData(outputMap[key] as ort.Tensor | undefined);
    if (values && values.length > 0) {
      const value = values[0];
      if (typeof value === "bigint") return Number(value);
      if (typeof value === "number") return value;
    }
  }

  return null;
}

function readProbability(outputMap: ort.InferenceSession.OnnxValueMap) {
  const preferred = ["output_probability", "probabilities", "probability"];
  for (const key of preferred) {
    const values = readTensorData(outputMap[key] as ort.Tensor | undefined);
    if (!values || values.length === 0) continue;
    if (values.length === 1) return Number(values[0]);
    return Number(values[1]);
  }

  return null;
}

export async function evaluateDepression(
  input: EvaluateInput,
): Promise<EvaluateResult> {
  const { userId } = await auth();
  if (!userId) {
    return { ok: false, error: "You must be signed in." };
  }
  const existing = await db
  .select({ gender: profile.gender })
  .from(profile)
  .where(eq(profile.userId, userId))
  .limit(1);
  
  if (existing.length === 0) {
      return { ok: false, error: "Profile not found." };
    }
    
    const gender = existing[0].gender;
    const city = "Mumbai";
    const session = await getSession();
    console.log("ONNX inputs:", session.inputNames);

  const availableInputs = new Set(session.inputNames);
  const inputs: Record<string, ort.Tensor> = {};
  const missing: string[] = [];

  const setInput = (primary: string, aliases: string[], value: ort.Tensor) => {
    const name = pickInputName(availableInputs, primary, aliases);
    if (!name) {
      missing.push(primary);
      return;
    }
    inputs[name] = value;
  };

  setInput("city", [], toStringTensor(city));
  setInput("gender", [], toStringTensor(gender));
  setInput("age", [], toFloatTensor(input.age));
  setInput("profession", [], toStringTensor(input.profession));
  setInput("degree", [], toStringTensor(input.degree));
  setInput(
    "sleep_duration",
    ["sleep duration"],
    toStringTensor(input.sleep_duration),
  );
  setInput(
    "dietary_habits",
    ["dietary habits"],
    toStringTensor(input.dietary_habits),
  );
  setInput(
    "family_history_of_mental_illness",
    ["family history of mental illness"],
    toStringTensor(input.family_history),
  );
  setInput(
    "have_you_ever_had_suicidal_thoughts__",
    [
      "have you ever had suicidal thoughts ?",
      "have_you_ever_had_suicidal_thoughts ?",
      "have_you_ever_had_suicidal_thoughts",
      "have_you_ever_had_suicidal_thoughts_",
      "have_you_ever_had_suicidal_thoughts_?",
      "have_you_ever_had_suicidal_thoughts__?",
      "haveyoueverhadsuicidalthoughts",
      "haveyoueverhadsuicidalthoughts?",
    ],
    toStringTensor(input.suicidal_thoughts),
  );
  setInput(
    "academic_pressure",
    ["academic pressure"],
    toFloatTensor(input.academic_pressure),
  );
  setInput(
    "work_pressure",
    ["work pressure"],
    toFloatTensor(input.work_pressure),
  );
  setInput(
    "job_satisfaction",
    ["job satisfaction"],
    toFloatTensor(input.job_satisfaction),
  );
  setInput(
    "study_satisfaction",
    ["study satisfaction"],
    toFloatTensor(input.study_satisfaction),
  );
  setInput(
    "work_study_hours",
    ["work/study hours"],
    toFloatTensor(input.work_study_hours),
  );
  setInput(
    "financial_stress",
    ["financial stress"],
    toFloatTensor(input.financial_stress),
  );
  setInput("cgpa", [], toFloatTensor(input.cgpa));

  if (missing.length > 0) {
    return {
      ok: false,
      error: `Model inputs missing: ${missing.join(", ")}. Available inputs: ${[
        ...availableInputs,
      ].join(", ")}`,
    };
  }
  console.log("Running ONNX session with inputs:", inputs);

  const outputMap = await session.run(inputs);
  const values = readTensorData(
    (outputMap.probabilities || outputMap.output_probability) as
      | ort.Tensor
      | undefined,
  );

  let prediction = readLabel(outputMap);
  let probability = readProbability(outputMap);

  if (values && values.length >= 2) {
    const numeric = values.map((value) => Number(value));
    prediction = numeric[1] >= numeric[0] ? 1 : 0;
    probability = numeric[prediction];
  }

  console.log("ONNX outputs:", outputMap);
  console.log("Extracted prediction:", prediction, "probability:", probability);
  if (prediction === null) {
    return { ok: false, error: "Model output missing prediction." };
  }

  return {
    ok: true,
    prediction,
    probability: probability === null ? undefined : probability,
  };
}

export async function savePrediction(
  predictionValue: number,
  probabilityValue: number | null,
): Promise<{ ok: boolean; error?: string }> {
  const { userId } = await auth();
  if (!userId) {
    return { ok: false, error: "You must be signed in." };
  }

  try {
    const probabilityString = probabilityValue !== null 
      ? probabilityValue.toFixed(4) 
      : "0.0000";

    console.log(
      "Saving prediction:",
      { userId, predictionValue, probabilityString }
    );

    await db.insert(prediction).values({
      userId,
      prediction: predictionValue,
      probability: probabilityString,
    });

    console.log("Prediction saved successfully");
    return { ok: true };
  } catch (error) {
    console.error("Failed to save prediction:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return { ok: false, error: `Failed to save prediction: ${errorMessage}` };
  }
}
