import React from "react";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type Step1Props = {
  formData: {
    profession: string;
    degree: string;
    age: string;
    cgpa: string;
    study_satisfaction: string;
  };
  errors: Partial<
    Record<
      | "profession"
      | "degree"
      | "age"
      | "cgpa"
      | "study_satisfaction",
      string
    >
  >;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectChange: (name: string, value: string | null) => void;
};

export default function Step1({
  formData,
  errors,
  onInputChange,
  onSelectChange,
}: Step1Props) {
  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <label className="text-sm font-medium">Profession</label>
        <Select
          value={formData.profession}
          onValueChange={(value) => onSelectChange("profession", value)}
        >
          <SelectTrigger
            className={
              errors.profession
                ? "w-full border-destructive"
                : "w-full transition-all"
            }
          >
            <SelectValue placeholder="Select your profession" />
          </SelectTrigger>
          <SelectContent>
            {[
              "Student",
              "Working Professional",
              "Unemployed",
              "Self-Employed",
            ].map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.profession && (
          <p className="text-sm text-destructive">{errors.profession}</p>
        )}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Degree</label>
        <Select
          value={formData.degree}
          onValueChange={(value) => onSelectChange("degree", value)}
        >
          <SelectTrigger
            className={errors.degree ? "w-full border-destructive" : "w-full"}
          >
            <SelectValue placeholder="Select your degree" />
          </SelectTrigger>
          <SelectContent>
            {
              [
                "B.Pharm",
                "BSc",
                "BA",
                "BCA",
                "M.Tech",
                "PhD",
                "Class 12",
                "B.Ed",
                "LLB",
                "BE",
                "M.Ed",
                "MSc",
                "BHM",
                "M.Pharm",
                "MCA",
                "MA",
                "B.Com",
                "MD",
                "MBA",
                "MBBS",
                "M.Com",
                "B.Arch",
                "LLM",
                "B.Tech",
                "BBA",
                "ME",
                "MHM",
                "Others",
              ].map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))
            }
          </SelectContent>
        </Select>
        {errors.degree && (
          <p className="text-sm text-destructive">{errors.degree}</p>
        )}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Age</label>
        <Input
          type="number"
          name="age"
          min="10"
          max="100"
          placeholder="Enter your age"
          value={formData.age}
          onChange={onInputChange}
          aria-invalid={!!errors.age}
          className={errors.age ? "border-destructive" : undefined}
        />
        {errors.age && <p className="text-sm text-destructive">{errors.age}</p>}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">CGPA (1-4)</label>
        <Input
          type="number"
          name="cgpa"
          min="1"
          max="4"
          step="0.01"
          placeholder="Enter your CGPA (1-4)"
          value={formData.cgpa}
          onChange={onInputChange}
          aria-invalid={!!errors.cgpa}
          className={errors.cgpa ? "border-destructive" : undefined}
        />
        {errors.cgpa && (
          <p className="text-sm text-destructive">{errors.cgpa}</p>
        )}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Study Satisfaction (1-10)</label>
        <Input
          type="number"
          name="study_satisfaction"
          min="1"
          max="10"
          placeholder="Rate from 1 to 10"
          value={formData.study_satisfaction}
          onChange={onInputChange}
          aria-invalid={!!errors.study_satisfaction}
          className={
            errors.study_satisfaction ? "border-destructive" : undefined
          }
        />
        {errors.study_satisfaction && (
          <p className="text-sm text-destructive">
            {errors.study_satisfaction}
          </p>
        )}
      </div>
    </div>
  );
}
