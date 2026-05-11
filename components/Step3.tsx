import React from "react";
import { Input } from "./ui/input";

type Step3Props = {
  formData: {
    academic_pressure: string;
    work_pressure: string;
    work_study_hours: string;
    financial_stress: string;
  };
  errors: Partial<
    Record<
      | "academic_pressure"
      | "work_pressure"
      | "work_study_hours"
      | "financial_stress",
      string
    >
  >;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function Step3({
  formData,
  errors,
  onInputChange,
}: Step3Props) {
  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <label className="text-sm font-medium">Academic Pressure (1-10)</label>
        <Input
          type="number"
          name="academic_pressure"
          min="1"
          max="10"
          placeholder="Rate from 1 to 10"
          value={formData.academic_pressure}
          onChange={onInputChange}
          aria-invalid={!!errors.academic_pressure}
          className={errors.academic_pressure ? "border-destructive" : undefined}
        />
        {errors.academic_pressure && (
          <p className="text-sm text-destructive">
            {errors.academic_pressure}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Work Pressure (1-10)</label>
        <Input
          type="number"
          name="work_pressure"
          min="1"
          max="10"
          placeholder="Rate from 1 to 10"
          value={formData.work_pressure}
          onChange={onInputChange}
          aria-invalid={!!errors.work_pressure}
          className={errors.work_pressure ? "border-destructive" : undefined}
        />
        {errors.work_pressure && (
          <p className="text-sm text-destructive">{errors.work_pressure}</p>
        )}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Work/Study Hours Per Day</label>
        <Input
          type="number"
          name="work_study_hours"
          placeholder="Enter hours"
          value={formData.work_study_hours}
          onChange={onInputChange}
          aria-invalid={!!errors.work_study_hours}
          className={errors.work_study_hours ? "border-destructive" : undefined}
        />
        {errors.work_study_hours && (
          <p className="text-sm text-destructive">
            {errors.work_study_hours}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Financial Stress (1-10)</label>
        <Input
          type="number"
          name="financial_stress"
          min="1"
          max="10"
          placeholder="Rate from 1 to 10"
          value={formData.financial_stress}
          onChange={onInputChange}
          aria-invalid={!!errors.financial_stress}
          className={errors.financial_stress ? "border-destructive" : undefined}
        />
        {errors.financial_stress && (
          <p className="text-sm text-destructive">
            {errors.financial_stress}
          </p>
        )}
      </div>
    </div>
  );
}
