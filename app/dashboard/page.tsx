import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import History from "@/components/History";
import CurrentStatus from "@/components/CurrentStatus";
import { db } from "@/db/connection";
import { profile } from "@/db/schema/profile";
import { prediction } from "@/db/schema/prediction";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { desc } from "drizzle-orm";

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const profileData = await db
    .select()
    .from(profile)
    .where(eq(profile.userId, userId));

  if (profileData.length === 0) {
    redirect("/create-profile");
  }

  const predictions = await db
    .select()
    .from(prediction)
    .where(eq(prediction.userId, userId))
    .orderBy(desc(prediction.date));

  const lastPrediction = predictions[0]
    ? {
        date: predictions[0].date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        prediction: predictions[0].prediction,
        probability: predictions[0].probability,
      }
    : undefined;

  const formattedPredictions = predictions.map((p) => ({
    id: p.id,
    date: p.date,
    prediction: p.prediction,
    probability: p.probability,
  }));

  return (
    <div className="p-4">
      <Header />
      <HeroSection />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-8">
        <CurrentStatus lastPrediction={lastPrediction} />
        <History predictions={formattedPredictions} />
      </div>
    </div>
  );
}
