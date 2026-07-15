import React, { useState } from "react";
import { 
  CheckCircle, 
  XCircle, 
  HelpCircle, 
  BookOpen, 
  ArrowRight, 
  RotateCcw, 
  Award,
  Sparkles,
  Info
} from "lucide-react";
import { QuizQuestion } from "../types";

export default function DiagnosticQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const questions: QuizQuestion[] = [
    {
      id: "q1",
      question: "If a heavy steel bowling ball and a light tennis ball are dropped simultaneously in a perfect vacuum (zero air resistance), which will hit the ground first?",
      options: [
        "The heavy bowling ball hits first because it weighs more.",
        "The light tennis ball hits first because it has less inertia.",
        "Both hit at the exact same time.",
        "They float because there is no atmosphere."
      ],
      correctIndex: 2,
      explanation: "In a vacuum, gravity is the only acting force. By Newton's Second Law: $F = ma \\implies mg = ma$. The mass ($m$) cancels out perfectly, meaning both experience the identical acceleration ($a = g$). Thus, they land simultaneously!"
    },
    {
      id: "q2",
      question: "At the peak height of a projectile's parabolic flight in a vacuum, which of the following is true regarding its velocity vectors?",
      options: [
        "Both horizontal ($v_x$) and vertical ($v_y$) velocities are zero.",
        "Vertical velocity ($v_y$) is zero, but horizontal velocity ($v_x$) remains unchanged.",
        "Horizontal velocity is zero, and vertical velocity is at its maximum.",
        "Velocity vectors double due to potential energy."
      ],
      correctIndex: 1,
      explanation: "Gravity only exerts a vertical force downwards. Therefore, horizontal velocity ($v_x$) remains constant throughout the flight. Vertical velocity ($v_y$) decreases steadily on the way up, stopping completely ($v_y = 0$) at the peak before reversing direction."
    },
    {
      id: "q3",
      question: "Which of the following launch angles maximizes the horizontal landing range of a projectile in a vacuum?",
      options: [
        "30°",
        "45°",
        "60°",
        "90°"
      ],
      correctIndex: 1,
      explanation: "The theoretical range equation is $R = \\frac{v_0^2 \\sin(2\\theta)}{g}$. The maximum value of the sine function is 1, which occurs when its argument is 90°. Since the argument is $2\\theta$, we solve $2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$."
    },
    {
      id: "q4",
      question: "How does the addition of atmospheric air resistance (drag) impact the flight trajectory shape?",
      options: [
        "It stretches it horizontally, making it go farther.",
        "It has no impact since gravity is stronger than wind.",
        "It makes the trajectory asymmetric, causing a steeper, shorter drop at the end.",
        "It forces the projectile to fly in a perfectly straight diagonal line."
      ],
      correctIndex: 2,
      explanation: "Air resistance exerts a friction force opposite to the direction of motion, decaying both horizontal and vertical velocities. As horizontal velocity drains, the projectile falls more vertically, causing a shorter, steeper drop and an asymmetric flight trail."
    }
  ];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
  };

  const handleConfirm = () => {
    if (selectedOpt === null || isAnswered) return;
    setIsAnswered(true);
    if (selectedOpt === questions[currentIdx].correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="bg-gradient-to-br from-[#1E293B] to-[#0A0C12] rounded-2xl border border-white/10 p-6 text-[#E0E2E6] max-w-2xl mx-auto my-4 font-sans" id="diagnostic-quiz-root">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
        <div>
          <h4 className="text-sm font-semibold text-white flex items-center gap-1.5 font-serif">
            <BookOpen className="text-blue-400 w-4.5 h-4.5" /> Conceptual Diagnostics Quiz
          </h4>
          <p className="text-[11px] text-white/50 italic font-serif">
            Formative diagnostic testing mapping directly to CALTech Assessment Rubrics.
          </p>
        </div>
        <span className="bg-[#0A0C12] px-3 py-1 rounded-xl border border-white/10 text-[10px] font-mono font-semibold text-white/70 uppercase tracking-wider">
          {quizFinished ? "Completed" : `Question ${currentIdx + 1}/${questions.length}`}
        </span>
      </div>

      {!quizFinished ? (
        <div className="space-y-5">
          {/* Question text */}
          <p className="text-xs sm:text-sm font-medium text-white leading-relaxed">
            {questions[currentIdx].question}
          </p>

          {/* Options list */}
          <div className="flex flex-col gap-2.5">
            {questions[currentIdx].options.map((opt, oIdx) => {
              const isSelected = selectedOpt === oIdx;
              const isCorrect = questions[currentIdx].correctIndex === oIdx;
              
              let borderClass = "border-white/5 hover:border-white/10 bg-[#0A0C12]/40 text-white/80";
              if (isSelected && !isAnswered) {
                borderClass = "border-blue-500 bg-blue-600/10 text-blue-300 ring-1 ring-blue-500/10";
              } else if (isAnswered) {
                if (isCorrect) {
                  borderClass = "border-emerald-500/80 bg-emerald-950/20 text-emerald-300 ring-1 ring-emerald-500/10";
                } else if (isSelected) {
                  borderClass = "border-rose-500/80 bg-rose-950/20 text-rose-300 ring-1 ring-rose-500/10";
                } else {
                  borderClass = "border-white/5 opacity-45 bg-[#0A0C12]/20 text-white/30";
                }
              }

              return (
                <button
                  id={`quiz-opt-${oIdx}`}
                  key={oIdx}
                  onClick={() => handleSelect(oIdx)}
                  disabled={isAnswered}
                  className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between gap-3 ${borderClass}`}
                >
                  <span className="font-medium leading-relaxed">{opt}</span>
                  {isAnswered && isCorrect && <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="w-4.5 h-4.5 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Explanations block */}
          {isAnswered && (
            <div className="p-4 rounded-xl border border-blue-500/10 bg-blue-500/5 animate-fade-in space-y-2">
              <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1 font-mono">
                <Info className="w-3.5 h-3.5" /> Conceptual Explanation
              </span>
              <p className="text-xs text-white/70 leading-relaxed font-serif italic">
                {questions[currentIdx].explanation}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            {!isAnswered ? (
              <button
                id="btn-confirm-answer"
                onClick={handleConfirm}
                disabled={selectedOpt === null}
                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-40 text-white font-bold text-[10px] uppercase tracking-wider font-mono py-2 px-4 rounded-xl transition-colors border border-blue-500/20 shadow-md"
              >
                Submit Answer
              </button>
            ) : (
              <button
                id="btn-next-question"
                onClick={handleNext}
                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-bold text-[10px] uppercase tracking-wider font-mono py-2 px-4 rounded-xl transition-colors border border-blue-500/20 shadow-md"
              >
                {currentIdx < questions.length - 1 ? "Next Question" : "View Final Score"}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center py-6 space-y-5 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mx-auto text-blue-400">
            <Award className="w-9 h-9" />
          </div>

          <div className="space-y-1">
            <h5 className="text-lg font-semibold text-white font-serif">Diagnostics Finished!</h5>
            <p className="text-xs text-white/45">Here is your assessment scorecard:</p>
          </div>

          <div className="bg-[#0A0C12]/50 rounded-xl p-4 border border-white/10 max-w-xs mx-auto text-center space-y-1.5">
            <span className="text-4xl font-extrabold text-white font-mono">{score} / {questions.length}</span>
            <p className="text-[10px] uppercase font-bold text-blue-400 tracking-wider font-mono">
              {score === questions.length ? "Inquiry Expert 🥇" : score >= 2 ? "Capable Physicist 🥈" : "Emerging Learner 🥉"}
            </p>
          </div>

          <p className="text-xs text-white/40 max-w-md mx-auto leading-relaxed font-serif italic">
            This quiz validates objective LO3, testing whether you can match physical mechanics concepts to graphical flight behaviors under various drag and gravitational environments.
          </p>

          <button
            id="btn-restart-quiz"
            onClick={handleReset}
            className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 active:bg-white/20 text-white/80 font-bold text-[10px] uppercase tracking-wider font-mono py-2 px-4 rounded-xl transition-colors border border-white/10 mx-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restart Assessment
          </button>
        </div>
      )}
    </div>
  );
}
