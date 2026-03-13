import Chat from "@/components/Chat";
import { MessageCircleHeart } from "lucide-react";

export default function Home() {
  return (
    <main className="flex h-screen flex-col items-center justify-center bg-slate-50 overflow-hidden">
      <div className="w-full max-w-3xl h-full flex flex-col bg-white shadow-xl md:border-x md:border-slate-200 relative">
        {/* Header */}
        <header className="glass-header flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-brand-blue/10 p-2 rounded-full">
              <MessageCircleHeart className="w-6 h-6 text-brand-blue" />
            </div>
            <div>
              <h1 className="font-semibold text-lg text-slate-800 leading-tight">El Escuchante</h1>
              <p className="text-xs text-slate-500">Acompañamiento filosófico</p>
            </div>
          </div>
        </header>

        {/* Chat Area */}
        <Chat />
      </div>
    </main>
  );
}
