import { cn } from "@/lib/utils";
import type { Message } from "./chat-panel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, User } from "lucide-react";

type ChatMessageProps = {
  message: Message;
};

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUserMessage = message.role === "user";

  return (
    <div
      className={cn(
        "flex items-start gap-3 animate-in fade-in",
        isUserMessage ? "justify-end" : "justify-start"
      )}
    >
      {!isUserMessage && (
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-primary/20">
            <Bot className="h-5 w-5 text-primary" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "max-w-sm sm:max-w-md md:max-w-lg rounded-xl px-4 py-3 text-sm md:text-base shadow",
          isUserMessage
            ? "bg-primary text-primary-foreground rounded-br-none"
            : "bg-card text-card-foreground rounded-bl-none"
        )}
      >
        <div className="prose prose-sm prose-p:leading-normal dark:prose-invert break-words">
          {message.content}
        </div>
      </div>
      {isUserMessage && (
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-accent text-accent-foreground">
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
