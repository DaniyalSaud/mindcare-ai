"use client";

import React, { useState } from "react";
import { Input } from "./ui/input";
import { useChat } from "@ai-sdk/react";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
interface Message {
  user: "user" | "assistant";
  text: string;
}

export default function Chatbot({
  prediction,
  probability,
}: {
  prediction: number;
  probability: number | null;
}) {
  const [inputValue, setInputValue] = useState("");
  const { messages, sendMessage } = useChat();

  const handleSend = () => {
    if (inputValue.trim() === "") return;
    sendMessage({ text: inputValue });
    setInputValue("");
  };

  return (
    <div className="flex flex-col items-stretch justify-between rounded-3xl border border-white/10 bg-neutral-800/70 p-6 shadow-2xl">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200/70">
            MindCare Chat
          </p>
          <p className="mt-2 text-sm text-neutral-300/90">
            A calm space to reflect and plan.
          </p>
        </div>
        <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-neutral-200">
          Live
        </span>
      </div>

      <div className="mt-6 flex max-h-[420px] flex-1 flex-col">
        <ScrollArea className="h-full pr-2">
          <div className="space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "bg-blue-500/20 text-white"
                      : "bg-neutral-900/80 text-neutral-200"
                  }`}
                >
                  {message.parts.map((part, i) => {
                    switch (part.type) {
                      case "text":
                        return (
                          <div key={`${message.id}-${i}`}>
                            {part.text}
                          </div>
                        );
                      default:
                        return null;
                    }
                  })}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-full border border-white/10 bg-neutral-900/80 px-3 py-2">
        <Input
          className="border-0 bg-transparent text-neutral-200 placeholder:text-neutral-500 focus-visible:ring-0 focus-visible:ring-offset-0"
          placeholder="Enter message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <Button
          className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 active:bg-blue-700"
          type="button"
          onClick={handleSend}
        >
          Send
        </Button>
      </div>
    </div>
  );
}
