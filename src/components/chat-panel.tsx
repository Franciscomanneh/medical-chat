"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { getAiResponse } from "@/app/actions";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, Send, User } from "lucide-react";
import ChatMessage from "./chat-message";
import TypingIndicator from "./typing-indicator";
import { useToast } from "@/hooks/use-toast";

export type Message = {
  id: string;
  role: "user" | "bot";
  content: React.ReactNode;
};

const suggestedMoods = ["Happy", "Stressed", "Tired", "Motivated"];

export default function ChatPanel() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "bot",
      content:
        "💛 Hi! I’m your virtual wellness coach. How are you feeling today?",
    },
  ]);
  
  const [formState, formAction] = useFormState(getAiResponse, {
    message: null,
    error: null,
  });
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (formState.message) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === "typing" ? { ...msg, content: formState.message } : msg
        )
      );
    } else if (formState.error) {
      setMessages((prev) =>
        prev.filter((msg) => msg.id !== "typing")
      );
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: formState.error,
      });
    }
  }, [formState, toast]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);
  
  const handleFormSubmit = (formData: FormData) => {
    const mood = formData.get("mood") as string;
    if (!mood || isPending) return;

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: "user", content: mood },
      { id: "typing", role: "bot", content: <TypingIndicator /> },
    ]);
    
    startTransition(() => {
      formAction(formData);
    });

    formRef.current?.reset();
  };

  const handleSuggestionClick = (mood: string) => {
    if (isPending) return;
    const formData = new FormData();
    formData.append("mood", mood);
    handleFormSubmit(formData);
  };

  function SubmitButton() {
    const { pending } = useFormStatus();
    return (
      <Button type="submit" size="icon" disabled={pending} aria-label="Send message">
        <Send className="h-4 w-4" />
      </Button>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto h-[75vh] sm:h-[80vh] flex flex-col shadow-xl">
      <CardHeader className="flex flex-row items-center gap-3 border-b">
        <Avatar>
          <AvatarImage src="" alt="MindfulChat Bot" />
          <AvatarFallback className="bg-primary/20 text-primary-foreground">
            <Bot className="text-primary" />
          </AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="font-headline text-lg">MindfulChat</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="p-4 sm:p-6 space-y-6">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <form
          ref={formRef}
          action={handleFormSubmit}
          className="w-full flex flex-col gap-4"
        >
          <div className="flex flex-wrap gap-2">
            {suggestedMoods.map((mood) => (
              <Button
                key={mood}
                variant="outline"
                size="sm"
                type="button"
                onClick={() => handleSuggestionClick(mood)}
                disabled={isPending}
              >
                {mood}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Input
              name="mood"
              placeholder="Type your mood here..."
              autoComplete="off"
              disabled={isPending}
            />
            <SubmitButton />
          </div>
        </form>
      </CardFooter>
    </Card>
  );
}
