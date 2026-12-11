import { useState, useRef, useEffect, type FormEvent } from "react";
import { Briefcase, MessageSquare, Send, X } from "lucide-react";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

const QUICK_PROMPTS = [
  { label: "Ask about projects", prompt: "Summarize Mayuri's verified projects and live demos." },
  { label: "Technical skills", prompt: "Explain Mayuri's technical skills accurately." },
  { label: "Education summary", prompt: "Summarize Mayuri's education and CGPA." },
  { label: "Certificates", prompt: "List Mayuri's certificate issuers and current placeholder status." },
  { label: "Contact info", prompt: "Provide Mayuri's verified contact information." },
];

export default function CodexAiWidget() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"assistant" | "recruiter">("assistant");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Hello. I am CODEX AI, trained exclusively on Mayuri Mundkar's verified portfolio records. Ask about her projects, technical skills, education, certificates, or switch to Recruiter Mode for a candidate brief.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const sendQuery = async (promptText: string, activeMode = mode) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    setError(null);
    const nextHistory = [...messages, { role: "user" as const, text: trimmed }];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/codex-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          mode: activeMode,
          history: nextHistory.slice(-6),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || `Request failed (${res.status})`);
      }
      setMessages((prev) => [...prev, { role: "model", text: json.reply }]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to reach CODEX AI.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input, mode);
  };

  const handleRecruiterBrief = () => {
    setMode("recruiter");
    sendQuery(
      "Generate an accurate, structured Recruiter Brief for Mayuri Mundkar based strictly on her stored verified portfolio profile.",
      "recruiter"
    );
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 no-print">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open CODEX AI portfolio assistant"
          className="inline-flex items-center gap-2.5 px-4 py-2.5 text-xs font-mono-label tracking-wide bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010] border border-[#111111] dark:border-[#F4F4F2] shadow-md hover:bg-[#3157D5] hover:border-[#3157D5] dark:hover:bg-[#5C7EF2] dark:hover:text-white transition-colors cursor-pointer"
        >
          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
          <span>CODEX AI</span>
        </button>
      ) : (
        <aside
          aria-label="CODEX AI Portfolio Assistant"
          className="w-[calc(100vw-2.5rem)] sm:w-[400px] h-[540px] max-h-[82vh] bg-white dark:bg-[#101010] border border-[#111111] dark:border-[#2A2A2A] shadow-xl flex flex-col"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-[#E5E5E5] dark:border-[#2A2A2A] flex items-center justify-between gap-3 bg-[#F5F5F3] dark:bg-[#1C1C1C]">
            <div>
              <p className="font-display text-sm font-semibold text-[#111111] dark:text-[#F4F4F2]">
                CODEX AI
              </p>
              <p className="font-mono-label text-[11px] text-[#666666] dark:text-[#A1A19E]">
                {mode === "recruiter" ? "Recruiter Mode" : "Portfolio Assistant"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close CODEX AI"
              className="p-1.5 text-[#666666] hover:text-[#111111] dark:hover:text-[#F4F4F2] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Mode Toggle Bar */}
          <div className="px-4 py-2 border-b border-[#E5E5E5] dark:border-[#2A2A2A] flex items-center justify-between gap-2 bg-white dark:bg-[#101010]">
            <div className="flex items-center gap-1 p-0.5 bg-[#F5F5F3] dark:bg-[#1C1C1C] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-sm">
              <button
                type="button"
                onClick={() => setMode("assistant")}
                className={`px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                  mode === "assistant"
                    ? "bg-white dark:bg-[#101010] text-[#111111] dark:text-[#F4F4F2]"
                    : "text-[#666666] dark:text-[#A1A19E]"
                }`}
              >
                Assistant
              </button>
              <button
                type="button"
                onClick={() => setMode("recruiter")}
                className={`px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                  mode === "recruiter"
                    ? "bg-white dark:bg-[#101010] text-[#111111] dark:text-[#F4F4F2]"
                    : "text-[#666666] dark:text-[#A1A19E]"
                }`}
              >
                Recruiter Mode
              </button>
            </div>

            <button
              type="button"
              onClick={handleRecruiterBrief}
              disabled={loading}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#3157D5] dark:text-[#5C7EF2] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              <Briefcase className="w-3 h-3" aria-hidden="true" />
              <span>Generate Brief</span>
            </button>
          </div>

          {/* Conversation Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 leading-relaxed whitespace-pre-line ${
                  msg.role === "user"
                    ? "ml-6 bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010]"
                    : "mr-4 bg-[#F5F5F3] dark:bg-[#1C1C1C] text-[#111111] dark:text-[#F4F4F2] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                Drafting verified response...
              </p>
            )}

            {error && (
              <div className="p-3 border border-[#B91C1C] text-xs text-[#B91C1C] dark:text-[#F87171]">
                {error}
              </div>
            )}
          </div>

          {/* Quick Actions Strip */}
          <div className="px-4 py-2 border-t border-[#E5E5E5] dark:border-[#2A2A2A] flex gap-1.5 overflow-x-auto bg-[#F5F5F3] dark:bg-[#1C1C1C]">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp.label}
                type="button"
                disabled={loading}
                onClick={() => sendQuery(qp.prompt)}
                className="px-2.5 py-1 text-[11px] border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#101010] hover:border-[#3157D5] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {qp.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-[#E5E5E5] dark:border-[#2A2A2A] flex items-center gap-2 bg-white dark:bg-[#101010]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, education..."
              aria-label="Ask CODEX AI a question"
              className="flex-1 px-3 py-2 text-xs bg-[#F5F5F3] dark:bg-[#1C1C1C] border border-[#E5E5E5] dark:border-[#2A2A2A] focus:outline-none focus:border-[#3157D5]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="p-2 bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010] hover:bg-[#3157D5] dark:hover:bg-[#5C7EF2] disabled:opacity-40 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </aside>
      )}
    </div>
  );
}
