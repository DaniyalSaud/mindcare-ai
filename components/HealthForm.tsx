"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import { evaluateDepression } from "@/app/evaluate/actions";

type FormData = {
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

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function HealthForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<FormData>({
    profession: "",
    degree: "",
    age: "",
    sleep_duration: "",
    dietary_habits: "",
    family_history: "",
    suicidal_thoughts: "",
    academic_pressure: "",
    work_pressure: "",
    job_satisfaction: "",
    study_satisfaction: "",
    work_study_hours: "",
    financial_stress: "",
    cgpa: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name as keyof FormData]) return prev;
      const { [name]: _, ...rest } = prev;
      return rest;
    });
  };

  const handleSelectChange = (name: string, value: string | null) => {
    const nextValue = value ?? "";
    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    setErrors((prev) => {
      if (!prev[name as keyof FormData]) return prev;
      const { [name]: _, ...rest } = prev;
      return rest;
    });
  };

  const validateRange = (
    value: string,
    min: number,
    max: number,
    label: string
  ) => {
    if (!value) return `${label} is required.`;
    const parsed = Number(value);
    if (Number.isNaN(parsed)) return `${label} must be a number.`;
    if (parsed < min || parsed > max) {
      return `${label} must be between ${min} and ${max}.`;
    }
    return "";
  };

  const validateStep = (targetStep: 1 | 2 | 3) => {
    const nextErrors: FormErrors = {};

    if (targetStep === 1) {
      if (!formData.profession) nextErrors.profession = "Profession is required.";
      if (!formData.degree) nextErrors.degree = "Degree is required.";

      const ageError = validateRange(formData.age, 10, 100, "Age");
      if (ageError) nextErrors.age = ageError;

      const cgpaError = validateRange(formData.cgpa, 1, 4, "CGPA");
      if (cgpaError) nextErrors.cgpa = cgpaError;

      const studySatError = validateRange(
        formData.study_satisfaction,
        1,
        10,
        "Study satisfaction"
      );
      if (studySatError) nextErrors.study_satisfaction = studySatError;
    }

    if (targetStep === 2) {
      if (!formData.sleep_duration) {
        nextErrors.sleep_duration = "Sleep duration is required.";
      }
      if (!formData.dietary_habits) {
        nextErrors.dietary_habits = "Dietary habits is required.";
      }
      if (!formData.family_history) {
        nextErrors.family_history = "Family history is required.";
      }
      if (!formData.suicidal_thoughts) {
        nextErrors.suicidal_thoughts = "This field is required.";
      }

      const jobSatError = validateRange(
        formData.job_satisfaction,
        1,
        10,
        "Job satisfaction"
      );
      if (jobSatError) nextErrors.job_satisfaction = jobSatError;
    }

    if (targetStep === 3) {
      const academicError = validateRange(
        formData.academic_pressure,
        1,
        10,
        "Academic pressure"
      );
      if (academicError) nextErrors.academic_pressure = academicError;

      const workError = validateRange(
        formData.work_pressure,
        1,
        10,
        "Work pressure"
      );
      if (workError) nextErrors.work_pressure = workError;

      const hoursError = validateRange(
        formData.work_study_hours,
        0,
        24,
        "Work/study hours"
      );
      if (hoursError) nextErrors.work_study_hours = hoursError;

      const financialError = validateRange(
        formData.financial_stress,
        1,
        10,
        "Financial stress"
      );
      if (financialError) nextErrors.financial_stress = financialError;
    }

    return nextErrors;
  };

  const handleNext = () => {
    const stepErrors = validateStep(step);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    if (step < 3) setStep((step + 1) as 1 | 2 | 3);
  };

  const handleSubmit = () => {
    const allErrors: FormErrors = {
      ...validateStep(1),
      ...validateStep(2),
      ...validateStep(3),
    };

    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      return;
    }

    setSubmitError(null);
    const cgpaValue = Number(formData.cgpa);
    const cgpaScaled = 1 + (cgpaValue - 1) * 3;

    startTransition(async () => {
      const response = await evaluateDepression({
        ...formData,
        cgpa: cgpaScaled.toFixed(2),
      });
      if (!response.ok) {
        setSubmitError(response.error ?? "Failed to run evaluation.");
        return;
      }

      const prediction =
        typeof response.prediction === "number" ? response.prediction : 0;
      const probability =
        typeof response.probability === "number"
          ? response.probability.toFixed(4)
          : "";
      const query = new URLSearchParams({
        prediction: prediction.toString(),
      });
      if (probability) query.set("probability", probability);
      router.push(`/evaluate/result?${query.toString()}`);
    });
  };

  const handlePrev = () => {
    if (step > 1) setStep((step - 1) as 1 | 2 | 3);
  };
  return (
    <div className="relative mx-auto w-full max-w-4xl px-4 py-10">
      <Card className="relative border-border/60 bg-neutral-900 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.6)] backdrop-blur">
        <CardHeader className="space-y-4 px-8 pt-10">
          <CardTitle className="text-3xl font-semibold tracking-tight text-center">
            Mental Health Evaluation
          </CardTitle>
          <div className="rounded-full bg-muted/60 p-1">
            <Progress className="h-2" value={step} max={3} />
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 px-8 pb-10">
          {submitError && (
            <p className="text-sm text-destructive text-center">
              {submitError}
            </p>
          )}
        {step === 1 && (
          <Step1
            formData={{
              profession: formData.profession,
              degree: formData.degree,
              age: formData.age,
              cgpa: formData.cgpa,
              study_satisfaction: formData.study_satisfaction,
            }}
            errors={errors}
            onInputChange={handleInputChange}
            onSelectChange={handleSelectChange}
          />
        )}
        {step === 2 && (
          <Step2
            formData={{
              sleep_duration: formData.sleep_duration,
              dietary_habits: formData.dietary_habits,
              family_history: formData.family_history,
              suicidal_thoughts: formData.suicidal_thoughts,
              job_satisfaction: formData.job_satisfaction,
            }}
            errors={errors}
            onSelectChange={handleSelectChange}
            onInputChange={handleInputChange}
          />
        )}
        {step === 3 && (
          <Step3
            formData={{
              academic_pressure: formData.academic_pressure,
              work_pressure: formData.work_pressure,
              work_study_hours: formData.work_study_hours,
              financial_stress: formData.financial_stress,
            }}
            errors={errors}
            onInputChange={handleInputChange}
          />
        )}
        </CardContent>
        <CardFooter className="items-center justify-between gap-4 px-8 pb-10">
          <Button
            disabled={step === 1}
            size={"lg"}
            variant={"outline"}
            className="h-11 w-full max-w-[200px] text-base font-medium"
            onClick={handlePrev}
          >
            Back
          </Button>
          <Button
            size={"lg"}
            className="h-11 w-full max-w-[240px] text-base font-semibold bg-blue-700 hover:bg-blue-900 active:bg-blue-950/70 text-white"
            onClick={step < 3 ? handleNext : handleSubmit}
            disabled={isPending}
          >
            {step < 3 ? "Next" : isPending ? "Submitting..." : "Submit"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
