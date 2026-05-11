import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "./ui/button";
import Link from "next/link";

export default function HeroSection() {
  return (
    <Card className="bg-linear-180 from-blue-950/60 to-black mt-2 pt-10">
      <CardHeader className="text-5xl">Evaluate Your Mental Health</CardHeader>
      <CardContent className="flex h-32">
        <CardDescription className="text-lg font-normal text-neutral-400">
          Take our AI-powered assessment to understand your mental health status. Answer a series of personalized questions, and our machine learning model will help identify if you may be experiencing depression. Get insights and take the first step towards better mental wellness.
        </CardDescription>
        <CardAction className="w-160 flex self-end items-center justify-end">
          <Link href={"/evaluate"} className="">
            <Button size={"lg"} className="bg-blue-700 hover:bg-blue-900 active:bg-blue-950/80  text-white rounded-full font-medium text-base cursor-pointer">
              Evaluate yourself
            </Button>
          </Link>
        </CardAction>
      </CardContent>
    </Card>
  );
}
