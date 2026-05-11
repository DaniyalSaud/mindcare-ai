import Header from "@/components/Header";
import React from "react";

export default function EvaluationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="h-full flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center">{children}</div>
    </div>
  );
}
