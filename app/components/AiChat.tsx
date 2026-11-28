"use client";

import { useState, useRef, useEffect } from "react";
import { X, PaperPlaneTilt, Robot, User } from "@phosphor-icons/react/ssr";

interface Message {
  role: "user" | "assistant";
  text: string;
}

const SYSTEM_CONTEXT = `You are an AI assistant for Eshwarachary Thatikonda's portfolio website.
Eshwarachary is a Founder & CEO of EHBVS Solutions, based in Tallada, Khammam, Telangana, India.
He is a full-stack developer, machine learning engineer, and mobile developer.
He has 15 LinkedIn roles, 10 GitHub repositories, and 64 verified certifications.
His skills include Python, React, SQL, MongoDB, Android, Node.js, and Machine Learning (NLP, vision).
He is currently learning at NxtWave CCBP 4.0 and IRC 4.0.
Answer questions about his work, skills, and background concisely and professionally.
If asked something unrelated to his portfolio, politely redirect the conversation.`;

const QUICK_PROMPTS = [
  "What are your top skills?",
  "Tell me about EHBVS Solutions",
  "What projects have you built?",
  "How can I hire you?",
];

export default function AiChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! I'm Eshwarachary's AI assistant. Ask me anything about his skills, projects, or experience. 👋",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const history = [...messages, userMsg].map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }],
      }));

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.NEXT_PUBLIC_GEMINI_API_KEY ?? ""}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_CONTEXT }] },
            contents: history,
            generationConfig: { maxOutputTokens: 256, temperature: 0.7 },
          }),
        },
      );

      if (!res.ok) throw new Error(`API error ${res.status}`);
      const data = await res.json() as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const reply =
        data.candidates?.[0]?.content?.parts?.[0]?.text ??
        "I couldn't generate a response. Please try again.";
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Sorry, I'm having trouble connecting right now. Please reach out via the contact form below!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send(input);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open AI chat"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#272727] border border-[#313131] flex items-center justify-center shadow-lg hover:bg-[#313131] active:scale-95 transition-all duration-200"
        >
          <Robot size={24} weight="fill" className="text-white" />
        </button>
      )}

      {/* Chat Panel */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="AI Portfolio Chat"
          className="fixed bottom-6 right-6 z-50 w-[340px] sm:w-[380px] h-[520px] flex flex-col rounded-3xl bg-[#111111] border border-[#272727] shadow-2xl overflow-hidden"
          style={{ animation: "fadeInUp 0.25s ease-out" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#1F1F1F] bg-[#181818]">
            <div className="flex items-center gap-2">
              <Robot size={18} weight="fill" className="text-white" />
              <span className="caption-2 text-white font-semibold">Portfolio AI</span>
              <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse ml-1" aria-label="Online" />
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-[#272727] transition-colors"
            >
              <X size={14} className="text-[#9B9B9B]" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3 scroll-smooth">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 items-start ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div className="shrink-0 w-7 h-7 rounded-full border border-[#272727] flex items-center justify-center bg-[#1F1F1F] mt-0.5">
                  {msg.role === "assistant" ? (
                    <Robot size={14} weight="fill" className="text-[#9B9B9B]" />
                  ) : (
                    <User size={14} weight="fill" className="text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-2xl caption-2 leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-[#272727] text-white rounded-tr-sm"
                      : "bg-[#1F1F1F] text-[#9B9B9B] rounded-tl-sm border border-[#272727]"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2 items-start">
                <div className="shrink-0 w-7 h-7 rounded-full border border-[#272727] flex items-center justify-center bg-[#1F1F1F]">
                  <Robot size={14} weight="fill" className="text-[#9B9B9B]" />
                </div>
                <div className="bg-[#1F1F1F] border border-[#272727] rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9B9B9B] animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9B9B9B] animate-bounce" style={{ animationDelay: "120ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9B9B9B] animate-bounce" style={{ animationDelay: "240ms" }} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  onClick={() => void send(q)}
                  className="px-2.5 py-1 rounded-full bg-[#1F1F1F] border border-[#272727] caption-4 text-[#9B9B9B] hover:text-white hover:border-[#313131] transition-colors duration-150 text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="px-4 py-3 border-t border-[#1F1F1F] bg-[#181818] flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything…"
              disabled={loading}
              className="flex-1 bg-[#1F1F1F] border border-[#272727] rounded-xl px-3 py-2 caption-2 text-white placeholder-[#9B9B9B] outline-none focus:border-[#313131] transition-colors disabled:opacity-50"
              aria-label="Chat input"
            />
            <button
              onClick={() => void send(input)}
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-9 h-9 shrink-0 rounded-xl bg-[#272727] border border-[#313131] flex items-center justify-center hover:bg-[#313131] disabled:opacity-40 disabled:cursor-not-allowed transition-colors active:scale-95"
            >
              <PaperPlaneTilt size={16} weight="fill" className="text-white" />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}
