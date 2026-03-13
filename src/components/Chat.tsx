"use client";

import { useChat } from "ai/react";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import { useEffect, useRef, useState } from "react";

export default function Chat() {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat({
    api: "/api/chat",
    onError: (err) => {
      console.error("Chat error:", err);
      setErrorMsg(err.message || "Error desconocido");
    },
    onFinish: (message) => {
      console.log("Message finished:", message);
      setErrorMsg(null);
    },
  });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Log messages para debug
  useEffect(() => {
    console.log("Messages:", messages);
    console.log("Loading:", isLoading);
    console.log("Error:", error);
  }, [messages, isLoading, error]);

  return (
    <div className="flex flex-col flex-1 h-full overflow-hidden">
      {/* Scrollable Message List Container */}
      <div className="flex-1 overflow-y-auto w-full relative bg-brand-bg/50">
        <div className="flex flex-col min-h-full py-8 px-4 sm:px-6">
          {messages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-70 mt-10">
              <div className="bg-brand-blue/5 p-4 rounded-2xl max-w-sm mb-6 border border-brand-blue/10">
                <p className="text-sm text-slate-600 italic">
                  &quot;Quien tiene un porqué para vivir puede soportar casi cualquier cómo.&quot;
                </p>
                <p className="text-xs text-slate-400 mt-2 font-medium">– F. Nietzsche</p>
              </div>
              <p className="text-slate-500 mb-2">Hola, soy El Escuchante.</p>
              <p className="text-sm text-slate-400 max-w-md">
                Estoy aquí para escucharte, explorar tus pensamientos y acompañarte en la búsqueda de sentido. 
                ¿Qué ocupa tu mente hoy?
              </p>
            </div>
          ) : (
            <MessageList messages={messages} />
          )}

          {/* Error Message */}
          {errorMsg && (
            <div className="flex justify-center my-4">
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg text-sm">
                Error: {errorMsg}
              </div>
            </div>
          )}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex justify-start my-4">
              <div className="bg-white border border-slate-100 shadow-sm rounded-2xl rounded-tl-sm px-5 py-4 max-w-[85%] sm:max-w-[75%]">
                <div className="flex gap-1.5 items-center">
                  <span className="w-2 h-2 rounded-full bg-brand-blue/40 animate-pulse"></span>
                  <span className="w-2 h-2 rounded-full bg-brand-blue/40 animate-pulse" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-2 h-2 rounded-full bg-brand-blue/40 animate-pulse" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            </div>
          )}

          {/* Invisible div to easily scroll to the bottom */}
          <div ref={messagesEndRef} className="h-4 w-full" />
        </div>
      </div>

      {/* Input Area */}
      <div className="glass-input z-10 w-full mt-auto">
        <ChatInput
          input={input}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
