import { type Message } from "ai/react";
import { User, Sparkles } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MessageListProps {
  messages: Message[];
}

export default function MessageList({ messages }: MessageListProps) {
  return (
    <div className="flex flex-col gap-6 w-full">
      {messages.map((message) => {
        const isUser = message.role === "user";

        return (
          <div
            key={message.id}
            className={cn(
              "flex w-full gap-3",
              isUser ? "justify-end" : "justify-start"
            )}
          >
            {/* Avatar for the Agent (left) */}
            {!isUser && (
              <div className="flex-shrink-0 mt-auto hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white shadow-sm ring-2 ring-white">
                <Sparkles className="w-4 h-4" />
              </div>
            )}

            {/* Message Bubble */}
            <div
              className={cn(
                "relative group flex flex-col gap-1 px-5 py-3.5 max-w-[85%] sm:max-w-[75%] md:max-w-[70%]",
                isUser
                  ? "bg-brand-blue text-white rounded-2xl rounded-tr-sm shadow-md shadow-brand-blue/10"
                  : "bg-white text-slate-700 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100"
              )}
            >
              <div className="prose prose-sm md:prose-base prose-slate max-w-none break-words leading-relaxed
                              prose-p:my-1 prose-a:text-brand-blue prose-strong:font-semibold
                              marker:text-slate-400">
                {/* 
                  En un proyeco real complejo podríamos usar react-markdown aquí,
                  pero para la prueba inicial, renderizamos el texto con saltos de línea básicos
                */}
                {message.content.split('\n').map((line: string, i: number) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))}
              </div>
            </div>

            {/* Avatar for the User (right) */}
            {isUser && (
              <div className="flex-shrink-0 mt-auto hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-500 shadow-inner ring-2 ring-white">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
