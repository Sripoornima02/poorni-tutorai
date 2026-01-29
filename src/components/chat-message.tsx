'use client';

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, User } from "lucide-react";

export interface ChatMessageProps {
  role: 'user' | 'model';
  content: string;
}

export function ChatMessage({ role, content }: ChatMessageProps) {
  return (
    <div className={cn("flex items-start gap-4", role === 'user' ? "justify-end" : "")}>
      {role === 'model' && (
        <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
          <AvatarFallback><Bot size={18} /></AvatarFallback>
        </Avatar>
      )}
      <div className={cn(
        "max-w-[75%] rounded-lg p-3 text-sm",
        role === 'model' ? "bg-muted" : "bg-primary text-primary-foreground"
      )}>
        <p className="whitespace-pre-wrap">{content}</p>
      </div>
       {role === 'user' && (
        <Avatar className="h-8 w-8 bg-secondary text-secondary-foreground">
          <AvatarFallback><User size={18} /></AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
