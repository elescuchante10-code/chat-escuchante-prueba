import { CornerDownLeft, Loader2 } from "lucide-react";

interface ChatInputProps {
  input: string;
  handleInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
}

export default function ChatInput({
  input,
  handleInputChange,
  handleSubmit,
  isLoading,
}: ChatInputProps) {
  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Submit on Enter (without Shift)
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      // Only submit if trimming the input doesn't result in an empty string
      if (input.trim() && !isLoading) {
        // Create a synthetic event to pass to handleSubmit
        const formEvent = new Event('submit', { bubbles: true, cancelable: true }) as unknown as React.FormEvent<HTMLFormElement>;
        handleSubmit(formEvent);
      }
    }
  };

  return (
    <div className="w-full px-4 py-4 sm:px-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim() && !isLoading) {
            handleSubmit(e);
          }
        }}
        className="relative flex items-center w-full max-w-4xl mx-auto"
      >
        <textarea
          value={input}
          onChange={handleInputChange}
          onKeyDown={onKeyDown}
          placeholder="Escribe tu mensaje aquí..."
          className="w-full min-h-[60px] max-h-[200px] resize-none overflow-hidden rounded-2xl border border-slate-200 bg-white px-5 py-4 pr-14 text-slate-800 focus:border-brand-blue focus:outline-none focus:ring-4 focus:ring-brand-blue/10 shadow-sm transition-all"
          rows={1}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-xl bg-brand-blue text-white transition-all hover:bg-brand-blue-dark disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <CornerDownLeft className="w-4 h-4" strokeWidth={2.5} />
          )}
          <span className="sr-only">Enviar mensaje</span>
        </button>
      </form>
      <div className="text-center mt-2">
        <p className="text-[10px] text-slate-400 font-medium">
          El Escuchante procesa tus mensajes para guiarte, pero no sustituye ayuda psicológica profesional.
        </p>
      </div>
    </div>
  );
}
