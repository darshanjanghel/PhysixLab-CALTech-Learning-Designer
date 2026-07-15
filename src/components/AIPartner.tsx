import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, AlertCircle, HelpCircle, GraduationCap } from "lucide-react";
import { ChatMessage, SimulationParams } from "../types";

interface AIPartnerProps {
  chatHistory: ChatMessage[];
  onSendMessage: (message: string) => void;
  isSending: boolean;
  params: SimulationParams;
}

export default function AIPartner({
  chatHistory,
  onSendMessage,
  isSending,
  params,
}: AIPartnerProps) {
  const [text, setText] = useState("");
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || isSending) return;
    onSendMessage(text.trim());
    setText("");
  };

  const quickQuestions = [
    "Explain horizontal vs vertical motion vectors.",
    "Why does 45° maximize range in a vacuum?",
    "How does crosswind affect acceleration vectors?",
    "Formula for time of flight in Earth gravity?",
  ];

  return (
    <div className="bg-gradient-to-br from-[#1E293B] to-[#0A0C12] rounded-2xl border border-white/10 p-4 text-[#E0E2E6] flex flex-col h-[400px] sm:h-[480px]" id="ai-partner-root">
      
      {/* Dr. Newton Header */}
      <div className="flex items-center gap-3 border-b border-white/10 pb-3 mb-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-md relative">
          <GraduationCap className="w-5 h-5" />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-[#0A0C12]" />
        </div>
        <div>
          <h4 className="text-xs sm:text-sm font-semibold text-white flex items-center gap-1 font-serif">
            Dr. Newton <Sparkles className="w-3 h-3 text-blue-400 fill-blue-400" />
          </h4>
          <p className="text-[10px] text-white/40 font-mono uppercase tracking-wider">AI Physics Tutor & Lab Partner</p>
        </div>
      </div>

      {/* Messages Sandbox */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 mb-3 scrollbar-thin scrollbar-thumb-white/5" id="chat-messages-container">
        {chatHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <GraduationCap className="w-10 h-10 text-blue-400 stroke-1 mb-2 animate-bounce" />
            <p className="text-xs font-semibold font-serif text-white">Welcome to the Physics Lab!</p>
            <p className="text-[10px] text-white/40 max-w-[200px] leading-relaxed mt-1 font-serif italic">
              I'm Dr. Newton. Ask me any kinematics formula, paradox, or help hitting your lab target!
            </p>
          </div>
        ) : (
          chatHistory.map((msg) => {
            const isAI = msg.sender === "ai";
            return (
              <div
                key={msg.id}
                className={`flex gap-2.5 max-w-[85%] ${isAI ? "self-start" : "ml-auto flex-row-reverse"}`}
              >
                {isAI && (
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-[10px] shrink-0 font-mono">
                    N
                  </div>
                )}
                <div
                  className={`p-2.5 rounded-xl text-xs leading-relaxed ${
                    isAI
                      ? "bg-[#0A0C12] border border-white/5 text-white/90"
                      : "bg-blue-600 text-white border border-blue-500/20"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })
        )}
        {isSending && (
          <div className="flex gap-2.5 items-center self-start text-xs text-white/40 pl-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-75" />
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-150" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-white/30">Dr. Newton is deriving formulas...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Questions Board */}
      {chatHistory.length < 3 && (
        <div className="mb-3">
          <span className="text-[9px] font-bold text-white/30 uppercase tracking-wider block mb-1.5 flex items-center gap-1 font-mono">
            <HelpCircle className="w-3 h-3" /> Quick Physics Questions
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {quickQuestions.map((q, idx) => (
              <button
                id={`quick-q-${idx}`}
                key={idx}
                onClick={() => onSendMessage(q)}
                disabled={isSending}
                className="p-1.5 rounded-lg border border-white/5 bg-[#0A0C12] hover:bg-white/5 text-left text-[9px] text-white/60 hover:text-white transition-colors truncate disabled:opacity-50 font-mono"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex gap-2" id="chat-input-form">
        <input
          id="chat-input-box"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isSending}
          placeholder="Ask Dr. Newton or test hypotheses..."
          className="flex-1 bg-[#0A0C12] text-xs text-white p-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-blue-500 placeholder-white/20"
        />
        <button
          id="btn-chat-send"
          type="submit"
          disabled={isSending || !text.trim()}
          className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-40 transition-colors shrink-0 flex items-center justify-center border border-blue-500/20"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
