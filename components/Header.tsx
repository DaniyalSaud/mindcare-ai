"use client";

import { Show, useAuth, UserButton } from "@clerk/nextjs";
import { Brain } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export default function Header() {
  const user = useAuth();
  const getRedirectUrl = () => {
    if (user.isSignedIn) {
      return "/dashboard";
    }
    return "/";
  };



  return (
    <header className="flex flex-row justify-between items-center p-4 gap-4 h-16">
      <Link
        href={getRedirectUrl()}
        className="flex items-center justify-between gap-2"
      >
        <Brain className="text-white w-8 h-8" />
        <h1 className="text-2xl font-bold">MindCare AI</h1>
      </Link>
      <Show when="signed-out">
        <div className="flex items-center justify-center gap-2">
          <Link href={"/sign-in"}>
            <Button className="bg-white border border-neutral-600 text-neutral-900 font-medium text-sm cursor-pointer">
              Sign In
            </Button>
          </Link>

          <Link href={"/signup"}>
            <Button className="bg-blue-700 hover:bg-blue-900 active:bg-blue-950/80 text-white font-medium text-sm cursor-pointer">
              Sign Up
            </Button>
          </Link>
        </div>
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </header>
  );
}
