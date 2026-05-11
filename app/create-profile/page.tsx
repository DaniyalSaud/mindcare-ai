"use client";

import { useMemo, useState, useTransition } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { createProfile } from "./actions";
import { useRouter } from "next/navigation";

type ProfileForm = {
  name: string;
  country: string;
  gender: string;
};

type ProfileErrors = Partial<Record<keyof ProfileForm, string>>;

export default function CreateProfilePage() {
  const router = useRouter();
  const [formData, setFormData] = useState<ProfileForm>({
    name: "",
    country: "",
    gender: "",
  });
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const countries = useMemo(
    () => [
      "United States",
      "Canada",
      "United Kingdom",
      "Germany",
      "France",
      "India",
      "Pakistan",
      "Australia",
      "Japan",
      "Brazil",
      "Other",
    ],
    []
  );

  const genders = useMemo(() => ["Female", "Male"], []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name as keyof ProfileForm]) return prev;
      const { [name]: _, ...rest } = prev;
      return rest;
    });
  };

  const handleSelectChange = (name: keyof ProfileForm, value: string | null) => {
    const nextValue = value ?? "";
    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const { [name]: _, ...rest } = prev;
      return rest;
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: ProfileErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Name is required.";
    if (!formData.country) nextErrors.country = "Country is required.";
    if (!formData.gender) nextErrors.gender = "Gender is required.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitError(null);
    startTransition(async () => {
      const result = await createProfile(formData);
      if (result.ok) {
        router.replace("/dashboard");
        return;
      }

      setSubmitError(result.error ?? "Failed to save profile.");
    });
  };

  return (
    <div className="flex min-h-full items-center justify-center px-6 py-10">
      <Card className="w-full max-w-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Create your profile</CardTitle>
          <CardDescription>
            Tell us a little about yourself to personalize your experience.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="grid gap-6">
            {submitError && (
              <p className="text-sm text-destructive text-center">
                {submitError}
              </p>
            )}
            <div className="grid gap-2">
              <label className="text-sm font-medium">Full name</label>
              <Input
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleInputChange}
                aria-invalid={!!errors.name}
                className={errors.name ? "border-destructive" : undefined}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name}</p>
              )}
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Country</label>
              <Select
                value={formData.country}
                onValueChange={(value) => handleSelectChange("country", value)}
              >
                <SelectTrigger
                  className={
                    errors.country ? "w-full border-destructive" : "w-full"
                  }
                >
                  <SelectValue placeholder="Select your country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.country && (
                <p className="text-sm text-destructive">{errors.country}</p>
              )}
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Gender</label>
              <Select
                value={formData.gender}
                onValueChange={(value) => handleSelectChange("gender", value)}
              >
                <SelectTrigger
                  className={
                    errors.gender ? "w-full border-destructive" : "w-full"
                  }
                >
                  <SelectValue placeholder="Select your gender" />
                </SelectTrigger>
                <SelectContent>
                  {genders.map((gender) => (
                    <SelectItem key={gender} value={gender}>
                      {gender}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.gender && (
                <p className="text-sm text-destructive">{errors.gender}</p>
              )}
            </div>
          </CardContent>
          <CardFooter className="justify-center pt-10">
            <Button type="submit" className="w-full max-w-sm" disabled={isPending}>
              {isPending ? (
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                    aria-hidden="true"
                  />
                  Saving...
                </span>
              ) : (
                "Save profile"
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
