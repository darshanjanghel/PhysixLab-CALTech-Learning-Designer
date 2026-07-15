/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Compass, 
  Sparkles, 
  Award, 
  HelpCircle, 
  FlaskConical, 
  Info, 
  GraduationCap, 
  Share2, 
  FileText,
  Brain,
  MessageSquareCode
} from "lucide-react";
import ProposalView from "./components/ProposalView";
import SimulatorCanvas from "./components/SimulatorCanvas";
import RechartsGraphs from "./components/RechartsGraphs";
import LabActivities from "./components/LabActivities";
import AIPartner from "./components/AIPartner";
import DiagnosticQuiz from "./components/DiagnosticQuiz";
import { SimulationParams, SimPoint, ChatMessage } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<"proposal" | "lab" | "quiz">("proposal");
  
  // Default physics simulation parameters
  const [params, setParams] = useState<SimulationParams>({
    velocity: 25,
    angle: 45,
    gravity: 9.8,
    drag: 0.0,
    wind: 0.0,
    targetDistance: 80,
    targetSize: 8,
  });

  // Trace of positions during the current flight simulation
  const [simPoints, setSimPoints] = useState<SimPoint[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeLabTitle, setActiveLabTitle] = useState<string>("Free Exploration");
  const [lastLaunchResult, setLastLaunchResult] = useState<{ hit: boolean; finalPoint: SimPoint | null } | null>(null);

  // Chat Drawer & AI Reviews
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Hello! I am Dr. Newton. I'm excited to explore classical mechanics with you. Need a formula, or want to understand how drag alters trajectories? Just ask, or load an activity below to begin!",
      timestamp: new Date(),
    }
  ]);
  const [isSendingChat, setIsSendingChat] = useState(false);
  const [isAIEvaluating, setIsAIEvaluating] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);

  // Load standard parameters from the custom challenges list
  const handleSelectActivity = (setupParams: Partial<SimulationParams>, labTitle: string) => {
    setParams((prev) => ({
      ...prev,
      ...setupParams,
    }));
    setActiveLabTitle(labTitle);
    setSimPoints([]);
    setLastLaunchResult(null);
    setAiFeedback(null);
  };

  // Called when simulation runs frame-by-frame
  const handleSimulationTick = (points: SimPoint[]) => {
    setSimPoints(points);
    if (points.length > 0) {
      setIsSimulating(true);
    }
  };

  // Called when simulation finishes (either hit target or ground)
  const handleSimulationComplete = (hitTarget: boolean, finalPoint: SimPoint) => {
    setIsSimulating(false);
    setLastLaunchResult({ hit: hitTarget, finalPoint });

    // Append standard prompt from AI to summarize launch details
    if (chatHistory.length < 15) {
      const summaryMsg = `Launch Log: Angle=${params.angle}°, Velocity=${params.velocity}m/s, Gravity=${params.gravity}m/s². Flight time: ${finalPoint.time.toFixed(2)}s. Range reached: ${finalPoint.x.toFixed(1)}m. Result: ${hitTarget ? 'Hit Target!' : 'Missed Target'}.`;
      
      setChatHistory((prev) => [
        ...prev,
        {
          id: `summary-${Date.now()}`,
          sender: "ai",
          text: `I recorded your latest trial! ${summaryMsg} ${
            hitTarget 
              ? "Incredible shot! What did you observe in the Velocity vs Time graph at the peak height of flight?" 
              : "Ah, just a bit off! Try adjusting your initial velocity ($v_0$) or launch angle to find the parabolic apex. How can I assist you with your calculations?"
          }`,
          timestamp: new Date()
        }
      ]);
    }
  };

  // Send student question to Gemini backend API
  const handleSendMessage = async (msgText: string) => {
    if (isSendingChat) return;

    // Add user message to state
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: msgText,
      timestamp: new Date(),
    };
    setChatHistory((prev) => [...prev, userMsg]);
    setIsSendingChat(true);

    try {
      const currentContext = {
        labTitle: activeLabTitle,
        velocity: params.velocity,
        angle: params.angle,
        gravity: params.gravity,
        drag: params.drag,
        wind: params.wind,
        targetDistance: params.targetDistance,
        hitTarget: lastLaunchResult?.hit || false,
        maxHeight: simPoints.length > 0 ? Math.max(...simPoints.map(p => p.y)) : 0,
        range: lastLaunchResult?.finalPoint?.x || 0
      };

      const response = await fetch("/api/physics-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: msgText,
          history: chatHistory.map((m) => ({ sender: m.sender, text: m.text })),
          context: currentContext,
        }),
      });

      const data = await response.json();
      
      setChatHistory((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: data.reply || "I apologize, my telemetry stream got slightly interrupted. Please check your variables and try again!",
          timestamp: new Date(),
        }
      ]);
    } catch (err) {
      console.error(err);
      setChatHistory((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: "ai",
          text: "I had a bit of trouble computing that formula. Feel free to continue using the simulator or test another variable!",
          timestamp: new Date(),
        }
      ]);
    } finally {
      setIsSendingChat(false);
    }
  };

  // Submit written student hypothesis to Gemini review API
  const handleSubmitHypothesis = async (hypothesisText: string, topicTitle: string) => {
    if (isAIEvaluating) return;

    setIsAIEvaluating(true);
    setAiFeedback(null);

    try {
      const currentContext = {
        activity: "hypothesis",
        labTitle: activeLabTitle,
        velocity: params.velocity,
        angle: params.angle,
        gravity: params.gravity,
        drag: params.drag,
        wind: params.wind,
        targetDistance: params.targetDistance,
        hitTarget: lastLaunchResult?.hit || false,
        maxHeight: simPoints.length > 0 ? Math.max(...simPoints.map(p => p.y)) : 0,
        range: lastLaunchResult?.finalPoint?.x || 0
      };

      const response = await fetch("/api/physics-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: hypothesisText,
          context: currentContext,
        }),
      });

      const data = await response.json();
      setAiFeedback(data.reply);
      
      // Also copy feedback into primary chat drawer
      setChatHistory((prev) => [
        ...prev,
        {
          id: `hyp-review-${Date.now()}`,
          sender: "ai",
          text: `🎓 I reviewed your hypothesis on "${topicTitle}"! Here is my feedback summary:\n\n${data.reply}`,
          timestamp: new Date(),
          isHypothesisReview: true
        }
      ]);
    } catch (err) {
      console.error(err);
      setAiFeedback("Failed to evaluate your hypothesis. Please confirm your internet connection or try re-submitting.");
    } finally {
      setIsAIEvaluating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0C12] font-sans text-[#E0E2E6] flex flex-col selection:bg-blue-500/30" id="main-application-shell">
      
      {/* Top Professional Header Navigation */}
      <header className="border-b border-white/10 bg-[#0A0C12]/80 backdrop-blur-md sticky top-0 z-50 px-4 sm:px-6 py-4" id="main-header">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          
          {/* Logo Title Block */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/10 shrink-0">
              <FlaskConical className="w-5.5 h-5.5" />
            </div>
            <div>
              <div className="flex flex-col">
                <div className="text-[#3B82F6] font-mono text-[10px] uppercase tracking-[0.3em] mb-1 leading-none">
                  CALTech Assessment Solution
                </div>
                <h1 className="text-xl sm:text-2xl font-serif text-white tracking-tight leading-none mt-1">
                  PhysixLab: <span className="text-[#60A5FA]">Inquiry Sandbox</span>
                </h1>
              </div>
              <p className="text-[10px] text-white/40 italic mt-1 font-serif">
                Bridging the Abstract: Technology-Enhanced Classical Mechanics
              </p>
            </div>
          </div>

          {/* Tab Selection Navigation */}
          <div className="flex flex-col sm:flex-row items-center gap-4 self-center md:self-end">
            <div className="text-right text-[10px] text-white/30 tracking-wider hidden lg:block font-mono leading-none">
              ACTIVE ENVIRONMENT: <span className="text-white font-serif italic text-xs uppercase font-light">HIGH SCHOOL PHYSICS</span>
            </div>
            <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 text-xs font-semibold">
              <button
                id="tab-proposal"
                onClick={() => setActiveTab("proposal")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all uppercase tracking-wider font-mono text-[10px] ${
                  activeTab === "proposal"
                    ? "bg-blue-600 text-white shadow-md font-bold border border-blue-500/20"
                    : "text-white/50 hover:text-white"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Solution Proposal
              </button>
              <button
                id="tab-lab"
                onClick={() => setActiveTab("lab")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all uppercase tracking-wider font-mono text-[10px] ${
                  activeTab === "lab"
                    ? "bg-blue-600 text-white shadow-md font-bold border border-blue-500/20"
                    : "text-white/50 hover:text-white"
                }`}
              >
                <FlaskConical className="w-3.5 h-3.5" />
                Lab Simulator
              </button>
              <button
                id="tab-quiz"
                onClick={() => setActiveTab("quiz")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all uppercase tracking-wider font-mono text-[10px] ${
                  activeTab === "quiz"
                    ? "bg-blue-600 text-white shadow-md font-bold border border-blue-500/20"
                    : "text-white/50 hover:text-white"
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                Diagnostic Quiz
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6" id="main-workspace-content">
        
        {/* VIEW 1: Formal CALTech Proposal */}
        {activeTab === "proposal" && (
          <div className="space-y-6 animate-fade-in" id="proposal-view-container">
            <div className="text-center max-w-xl mx-auto space-y-2 py-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-white tracking-tight">
                Interactive Technology-Enhanced Learning Blueprint
              </h2>
              <p className="text-xs text-white/50 leading-relaxed italic font-serif">
                Explore our full academic design proposal for high school physics classrooms. Afterwards, use the tabs above to engage with the simulator and check diagnostics.
              </p>
            </div>
            <ProposalView />
          </div>
        )}

        {/* VIEW 2: Complete Interactive Laboratory Environment */}
        {activeTab === "lab" && (
          <div className="space-y-6 animate-fade-in" id="lab-view-container">
            
            {/* Top info and badge row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/5 p-4 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                  <Brain className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold text-white">
                    Newtonian Mechanics Inquiry Workspace
                  </h3>
                  <p className="text-[10px] text-white/40">
                    Active Module: <span className="text-blue-400 font-semibold">{activeLabTitle}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-center bg-[#0A0C12] px-2.5 py-1 rounded-xl border border-white/10 text-[10px]">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="font-mono text-white/40 uppercase tracking-wider text-[9px]">Tactile Trial-and-Error Engaged</span>
              </div>
            </div>

            {/* Laboratory Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column (8 cols): Interactive Simulator Stage and Graphs */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                <SimulatorCanvas
                  params={params}
                  onSimulationTick={handleSimulationTick}
                  onSimulationComplete={handleSimulationComplete}
                  onParamsChange={(newParams) => setParams(newParams)}
                />
                <RechartsGraphs points={simPoints} />
              </div>

              {/* Right Column (4 cols): AI Chat Mentor */}
              <div className="lg:col-span-4">
                <AIPartner
                  chatHistory={chatHistory}
                  onSendMessage={handleSendMessage}
                  isSending={isSendingChat}
                  params={params}
                />
              </div>

            </div>

            {/* Lab Activities Container */}
            <LabActivities
              onSelectActivity={handleSelectActivity}
              activeLabTitle={activeLabTitle}
              isSimulating={isSimulating}
              lastLaunchResult={lastLaunchResult}
              onSubmitHypothesis={handleSubmitHypothesis}
              isAIEvaluating={isAIEvaluating}
              aiFeedback={aiFeedback}
            />

          </div>
        )}

        {/* VIEW 3: Interactive Diagnostics Quiz */}
        {activeTab === "quiz" && (
          <div className="space-y-6 animate-fade-in" id="quiz-view-container">
            <div className="text-center max-w-xl mx-auto space-y-2 py-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-white tracking-tight">
                Interactive Assessment & Verification Module
              </h2>
              <p className="text-xs text-white/50 leading-relaxed italic font-serif">
                Test your conceptual mechanics and graph comprehension using the quick quiz below. Instant socratic explanations are provided to solidify the learning objectives.
              </p>
            </div>
            <DiagnosticQuiz />
          </div>
        )}

      </main>

      {/* Footer Branding */}
      <footer className="border-t border-white/5 bg-[#0A0C12] py-8 mt-12 text-center text-[10px] text-white/20 uppercase tracking-[0.2em]" id="main-footer">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 PhysixLab. Designed as a Technology-Enhanced Learning Solution for the CALTech Assessment.</p>
          <div className="flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-semibold text-white/30">Empowering Classrooms with Intelligent Interactive Design</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
