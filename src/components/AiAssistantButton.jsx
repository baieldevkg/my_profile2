import { useState } from "react";

const messages = [
  {
    role: "assistant",
    text: "Hello! I&apos;m your AI assistant. Ask me about Baiel&apos;s skills, projects, or availability.",
  },
];

export default function AiAssistantButton() {
  const [open, setOpen] = useState(false);
  const [chat, setChat] = useState(messages);
  const [input, setInput] = useState("");

  const handleSend = (event) => {
    event.preventDefault();
    if (!input.trim()) return;

    setChat((current) => [...current, { role: "user", text: input.trim() }]);
    setInput("");
    setTimeout(() => {
      setChat((current) => [
        ...current,
        {
          role: "assistant",
          text: "Baiel is currently available for remote work worldwide. Reach out by email or Telegram for the fastest response.",
        },
      ]);
    }, 500);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-8 right-8 z-40 inline-flex items-center gap-3 rounded-full bg-slate-950/95 px-5 py-3 text-sm font-medium text-white shadow-[0_0_30px_rgba(6,182,212,0.25)] transition hover:-translate-y-0.5 hover:bg-slate-900"
      >
        <span className="inline-flex h-3.5 w-3.5 rounded-full bg-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.6)] animate-pulse" />
        AI Assistant
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-end justify-end bg-black/40 p-4 sm:items-center sm:p-6">
          <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-slate-950/95 p-5 shadow-[0_0_50px_rgba(6,182,212,0.22)] backdrop-blur-3xl">
            <div className="flex items-center justify-between gap-3 pb-3">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">
                  AI Assistant
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  Ask about Baiel&apos;s portfolio
                </h3>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full bg-white/5 px-3 py-2 text-sm text-slate-200 transition hover:bg-white/10"
              >
                Close
              </button>
            </div>
            <div className="flex max-h-[420px] flex-col gap-4 overflow-y-auto pr-2">
              {chat.map((message, index) => (
                <div
                  key={index}
                  className={`rounded-3xl p-4 ${message.role === "assistant" ? "bg-slate-900/80 text-slate-100" : "self-end bg-cyan-500/10 text-cyan-100"}`}
                >
                  <p className="text-sm leading-6">{message.text}</p>
                </div>
              ))}
            </div>
            <form
              onSubmit={handleSend}
              className="mt-4 flex items-center gap-3"
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about Baiel..."
                className="flex-1 rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
              />
              <button
                type="submit"
                className="rounded-3xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
