"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/db/connection";
import { profile } from "@/db/schema/profile";
import { eq } from "drizzle-orm";

type CreateProfileInput = {
  name: string;
  country: string;
  gender: string;
};

type CreateProfileResult = {
  ok: boolean;
  error?: string;
};

export async function createProfile(
  data: CreateProfileInput
): Promise<CreateProfileResult> {
  const { userId } = await auth();

  if (!userId) {
    return { ok: false, error: "You must be signed in." };
  }

  const name = data.name.trim();
  const country = data.country.trim();
  const gender = data.gender.trim();

  if (!name || !country || !gender) {
    return { ok: false, error: "All fields are required." };
  }

  const existing = await db
    .select({ id: profile.id })
    .from(profile)
    .where(eq(profile.userId, userId))
    .limit(1);

  if (existing.length > 0) {
    return { ok: false, error: "Profile already exists." };
  }

  await db.insert(profile).values({
    userId,
    name,
    country,
    gender,
  });

  return { ok: true };
}
