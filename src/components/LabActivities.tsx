import React, { useState } from "react";
import { 
  Compass, 
  MapPin, 
  HelpCircle, 
  CheckCircle, 
  AlertCircle, 
  BookOpen, 
  Award, 
  ArrowRight, 
  MessageSquare,
  Sparkles,
  ClipboardList,
  Flame
} from "lucide-react";
import { SimulationParams, SimPoint, LabActivity } from "../types";

interface LabActivitiesProps {
  onSelectActivity: (params: Partial<SimulationParams>, labTitle: string) => void;
  activeLabTitle: string;
  isSimulating: boolean;
  lastLaunchResult: { hit: boolean; finalPoint: SimPoint | null } | null;
  onSubmitHypothesis: (hypothesis: string, topic: string) => void;
  isAIEvaluating: boolean;
  aiFeedback: string | null;
}

export default function LabActivities({
  onSelectActivity,
  activeLabTitle,
  lastLaunchResult,
  onSubmitHypothesis,
  isAIEvaluating,
  aiFeedback,
}: LabActivitiesProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>("topic-a");
  const [writtenHypothesis, setWrittenHypothesis] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  const activities: LabActivity[] = [
    {
      id: "lab-1",
      title: "Earth Projectile Challenge",
      description: "Hit the red target zone on Earth (9.8 m/s²) with zero atmosphere. Test classical projectile trajectories.",
      objective: "Launch and hit the target at 80 meters. (g = 9.8 m/s², Drag = 0, Wind = 0)",
      setupParams: {
        gravity: 9.8,
        drag: 0,
        wind: 0,
        targetDistance: 80,
        targetSize: 8,
      },
      successCondition: (p, params) => Math.abs(p.x - params.targetDistance) <= params.targetSize / 2,
      successText: "Fantastic shot! You applied classical physics equations perfectly. In a vacuum, $R = \\frac{v_0^2 \\sin(2\\theta)}{g}$. Can you calculate the other angle that would hit this same spot?",
      hints: [
        "A launch angle of 45° maximizes horizontal range in a vacuum.",
        "With a 45° angle, try a velocity of approximately 28 m/s to cover 80 meters ($R \\approx \\frac{28^2 \\cdot 1}{9.8} \\approx 80$m).",
        "Complementary angles (e.g., 30° and 60°) hit the exact same distance in a vacuum! Try it."
      ]
    },
    {
      id: "lab-2",
      title: "Lunar Base Supply Drop",
      description: "Deliver supplies to a lunar base under extremely weak moon gravity. Projectiles fly higher and farther!",
      objective: "Hit the target at 120 meters. (g = 1.6 m/s², Drag = 0, Wind = 0)",
      setupParams: {
        gravity: 1.6,
        drag: 0,
        wind: 0,
        targetDistance: 120,
        targetSize: 10,
      },
      successCondition: (p, params) => Math.abs(p.x - params.targetDistance) <= params.targetSize / 2,
      successText: "Bullseye! Because moon gravity is only $\\approx 1/6$ of Earth, downward acceleration is weak. You need much lower initial speeds or lower angles to avoid completely overshooting the planetoid!",
      hints: [
        "Since gravity is only 1.6 m/s², the projectile stays aloft longer.",
        "Try a lower velocity, such as 14 m/s at 45° angle, or lower angles like 25° with 18 m/s."
      ]
    },
    {
      id: "lab-3",
      title: "Mars Sandstorm Navigation",
      description: "A heavy Martian dust storm is blowing hard. You must account for gravity, air density friction, and blowing headwinds!",
      objective: "Hit the target at 60 meters. (g = 3.7 m/s², Drag = 0.04, Wind = -10 m/s blowing left)",
      setupParams: {
        gravity: 3.7,
        drag: 0.04,
        wind: -10,
        targetDistance: 60,
        targetSize: 8,
      },
      successCondition: (p, params) => Math.abs(p.x - params.targetDistance) <= params.targetSize / 2,
      successText: "Phenomenal calculations! You successfully vector-summed the headwind and drag parameters. Atmospheric friction degrades horizontal velocity exponentially over time, shifting the optimum launch angle below 45°!",
      hints: [
        "The headwind of -10 m/s pushes the ball to the left throughout its flight path.",
        "Air resistance decreases both vertical and horizontal velocities. You'll need more initial velocity than in a vacuum.",
        "Try launching with a higher velocity (approx 26 m/s) and a moderate angle around 40°."
      ]
    }
  ];

  const hypothesisTopics = [
    {
      id: "topic-a",
      title: "How air resistance affects vertical vs horizontal velocities",
      prompt: "State your hypothesis about how horizontal and vertical velocities behave over time when air resistance (drag) is added compared to a vacuum. Support your claim using what you've observed in the graphs."
    },
    {
      id: "topic-b",
      title: "Optimum launch angle in atmosphere vs vacuum",
      prompt: "In a vacuum, 45° gives the maximum range. Predict how adding high atmospheric drag (e.g. 0.05) affects the optimum launch angle. Will it remain 45°, go higher, or go lower? Justify your physics rationale."
    },
    {
      id: "topic-c",
      title: "Heavy vs Light projectile acceleration under gravity",
      prompt: "Explain how air resistance affects heavier vs lighter projectiles. Do they accelerate downwards at the same rate in a vacuum? What happens when drag is toggled on? Connect this to Galileo's famous Leaning Tower of Pisa experiment."
    }
  ];

  const handleHypothesisSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!writtenHypothesis.trim()) return;
    const topicTitle = hypothesisTopics.find(t => t.id === selectedTopic)?.title || selectedTopic;
    onSubmitHypothesis(writtenHypothesis, topicTitle);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5" id="lab-activities-root">
      
      {/* Active Labs List */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="p-4 bg-gradient-to-br from-[#1E293B] to-[#0A0C12] border border-white/10 rounded-2xl">
          <h4 className="text-sm font-semibold text-white flex items-center gap-2 mb-1.5 font-serif">
            <ClipboardList className="text-blue-400 w-4 h-4" /> Lab Objectives
          </h4>
          <p className="text-xs text-white/50 italic font-serif">
            Select a target challenge to automatically pre-load laboratory parameters into your simulator.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {activities.map((lab) => {
            const isActive = activeLabTitle === lab.title;
            return (
              <div
                id={`lab-card-${lab.id}`}
                key={lab.id}
                className={`p-4 rounded-xl border transition-all text-left ${
                  isActive
                    ? "bg-gradient-to-br from-[#1E293B] to-[#0A0C12] border-blue-500 shadow-md ring-1 ring-blue-500/20"
                    : "bg-[#0A0C12]/40 border-white/5 hover:bg-white/5"
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <h5 className="font-semibold text-white text-xs sm:text-sm font-serif">{lab.title}</h5>
                  <button
                    id={`btn-select-${lab.id}`}
                    onClick={() => onSelectActivity(lab.setupParams, lab.title)}
                    className={`px-3 py-1 rounded-lg font-semibold text-[9px] uppercase tracking-wider font-mono transition-colors shrink-0 ${
                      isActive
                        ? "bg-blue-600 text-white border border-blue-500/20"
                        : "bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
                    }`}
                  >
                    {isActive ? "Loaded" : "Load Lab"}
                  </button>
                </div>
                <p className="text-[11px] text-white/50 mt-1.5 leading-relaxed font-serif italic">{lab.description}</p>
                
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 text-[10px]">
                  <span className="font-semibold text-blue-400 font-mono uppercase tracking-wider text-[9px]">Target Goal:</span>
                  <span className="text-white/70 truncate font-mono text-[9px]">{lab.objective}</span>
                </div>

                {isActive && lastLaunchResult && (
                  <div className="mt-3 p-2 rounded-lg bg-[#0A0C12] border border-white/10">
                    {lastLaunchResult.hit ? (
                      <div className="flex items-start gap-2 text-[10px] text-emerald-400">
                        <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold font-serif">Challenge Completed!</p>
                          <p className="text-white/80 leading-relaxed mt-0.5 font-serif italic">
                            {lab.successText}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2 text-[10px] text-rose-400">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold font-serif">Shot Missed Target</p>
                          <p className="text-white/80 leading-relaxed mt-0.5 font-serif italic">
                            Distance reached: {lastLaunchResult.finalPoint?.x.toFixed(1)}m. Check physics hints and adjust:
                          </p>
                          <ul className="list-disc pl-3 mt-1 space-y-1 text-white/50 font-serif italic">
                            {lab.hints.map((hint, i) => (
                              <li key={i}>{hint}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Hypothesis Workspace */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="bg-gradient-to-br from-[#1E293B] to-[#0A0C12] border border-white/10 rounded-2xl p-5 flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <h4 className="font-semibold text-white text-sm flex items-center gap-1.5 font-serif">
                <BookOpen className="text-blue-400 w-4.5 h-4.5" /> AI Science Hypothesis Notebook
              </h4>
              <span className="px-2 py-0.5 text-[9px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded font-mono uppercase tracking-wider">
                LO2 Assessment
              </span>
            </div>

            <p className="text-[11px] text-white/50 leading-relaxed mb-4 font-serif italic">
              Formulate hypotheses based on your simulation observations. Dr. Newton (our server-side AI) will analyze your scientific methodology, award feedback points, and correct physical misconceptions.
            </p>

            <form onSubmit={handleHypothesisSubmit} className="space-y-4">
              {/* Topic Select */}
              <div>
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider block mb-1.5 font-mono">
                  Step 1: Choose Research Topic
                </label>
                <div className="flex flex-col gap-2">
                  {hypothesisTopics.map((topic) => (
                    <button
                      id={`topic-btn-${topic.id}`}
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopic(topic.id)}
                      className={`p-2.5 rounded-lg border text-left text-xs font-semibold transition-colors ${
                        selectedTopic === topic.id
                          ? "bg-blue-600/15 border-blue-500 text-blue-300"
                          : "bg-[#0A0C12] border border-white/5 text-white/55 hover:text-white"
                      }`}
                    >
                      {topic.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Research Prompt */}
              <div className="p-3 bg-[#0A0C12] rounded-xl border border-white/5">
                <span className="text-[9px] font-semibold text-blue-400 block mb-1 font-mono uppercase tracking-wider">PROMPT GUIDELINE</span>
                <p className="text-[11px] text-white/70 italic leading-relaxed font-serif">
                  "{hypothesisTopics.find((t) => t.id === selectedTopic)?.prompt}"
                </p>
              </div>

              {/* Text Input */}
              <div>
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider block mb-1.5 font-mono">
                  Step 2: Draft Your Hypothesis
                </label>
                <textarea
                  id="hypothesis-textarea"
                  rows={4}
                  value={writtenHypothesis}
                  onChange={(e) => setWrittenHypothesis(e.target.value)}
                  placeholder="I hypothesize that vertical velocity decays linearly due to gravity ($g = -9.8\text{m/s}^2$), while horizontal velocity is unaffected in a vacuum... My evidence from the simulator shows..."
                  className="w-full text-xs bg-[#0A0C12] text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-blue-500 placeholder-white/20 font-sans leading-relaxed resize-none"
                />
              </div>

              <button
                id="btn-submit-hypothesis"
                type="submit"
                disabled={isAIEvaluating || !writtenHypothesis.trim()}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-50 text-white font-bold text-[10px] uppercase tracking-wider font-mono py-2 px-4 rounded-xl transition-colors border border-blue-500/20 shadow-md"
              >
                {isAIEvaluating ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Dr. Newton is Evaluating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 fill-white" />
                    Submit Scientific Hypothesis
                  </>
                )}
              </button>
            </form>
          </div>

          {/* AI Response Display */}
          {aiFeedback && (
            <div className="mt-4 p-4 rounded-xl border border-blue-500/10 bg-blue-500/5 animate-fade-in" id="ai-evaluation-feedback">
              <div className="flex items-center gap-2 border-b border-white/5 pb-2 mb-2">
                <Flame className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-[10px] font-bold text-blue-300 uppercase tracking-widest font-mono">
                  Socratic Feedback
                </span>
              </div>
              <div className="text-xs text-white/80 leading-relaxed whitespace-pre-wrap font-serif italic max-h-[180px] overflow-y-auto pr-1">
                {aiFeedback}
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
