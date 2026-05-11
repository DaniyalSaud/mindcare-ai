import React from "react";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type Step2Props = {
  formData: {
    sleep_duration: string;
    dietary_habits: string;
    family_history: string;
    suicidal_thoughts: string;
    job_satisfaction: string;
  };
  errors: Partial<
    Record<
      | "sleep_duration"
      | "dietary_habits"
      | "family_history"
      | "suicidal_thoughts"
      | "job_satisfaction",
      string
    >
  >;
  onSelectChange: (name: string, value: string) => void;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function Step2({
  formData,
  errors,
  onSelectChange,
  onInputChange,
}: Step2Props) {
  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <label className="text-sm font-medium">Sleep Duration</label>
        <Select
          value={formData.sleep_duration}
          onValueChange={(value) =>
            onSelectChange("sleep_duration", value ?? "")
          }
        >
          <SelectTrigger
            className={
              errors.sleep_duration
                ? "w-full border-destructive"
                : "w-full"
            }
          >
            <SelectValue placeholder="Select sleep duration" />
          </SelectTrigger>
          <SelectContent>
            {[
              "Less than 5 hours",
              "5-6 hours",
              "7-8 hours",
              "More than 8 hours",
            ].map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.sleep_duration && (
          <p className="text-sm text-destructive">{errors.sleep_duration}</p>
        )}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Dietary Habits</label>
        <Select
          value={formData.dietary_habits}
          onValueChange={(value) =>
            onSelectChange("dietary_habits", value ?? "")
          }
        >
          <SelectTrigger
            className={
              errors.dietary_habits
                ? "w-full border-destructive"
                : "w-full"
            }
          >
            <SelectValue placeholder="Select dietary habits" />
          </SelectTrigger>
          <SelectContent>
            {["Healthy", "Moderate", "Unhealthy"].map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.dietary_habits && (
          <p className="text-sm text-destructive">{errors.dietary_habits}</p>
        )}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">
          Family History of Mental Illness
        </label>
        <Select
          value={formData.family_history}
          onValueChange={(value) =>
            onSelectChange("family_history", value ?? "")
          }
        >
          <SelectTrigger
            className={
              errors.family_history
                ? "w-full border-destructive"
                : "w-full"
            }
          >
            <SelectValue placeholder="Select option" />
          </SelectTrigger>
          <SelectContent>
            {["Yes", "No"].map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.family_history && (
          <p className="text-sm text-destructive">{errors.family_history}</p>
        )}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">
          Have You Ever Had Suicidal Thoughts?
        </label>
        <Select
          value={formData.suicidal_thoughts}
          onValueChange={(value) =>
            onSelectChange("suicidal_thoughts", value ?? "")
          }
        >
          <SelectTrigger
            className={
              errors.suicidal_thoughts
                ? "w-full border-destructive"
                : "w-full"
            }
          >
            <SelectValue placeholder="Select option" />
          </SelectTrigger>
          <SelectContent>
            {["Yes", "No"].map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.suicidal_thoughts && (
          <p className="text-sm text-destructive">
            {errors.suicidal_thoughts}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Job Satisfaction (1-10)</label>
        <Input
          type="number"
          name="job_satisfaction"
          min="1"
          max="10"
          placeholder="Rate from 1 to 10"
          value={formData.job_satisfaction}
          onChange={onInputChange}
          aria-invalid={!!errors.job_satisfaction}
          className={errors.job_satisfaction ? "border-destructive" : undefined}
        />
        {errors.job_satisfaction && (
          <p className="text-sm text-destructive">
            {errors.job_satisfaction}
          </p>
        )}
      </div>
    </div>
  );
}
