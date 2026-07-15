import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Award, 
  BookOpen, 
  BrainCircuit, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  ChevronLeft, 
  ChevronRight, 
  Compass, 
  Cpu, 
  FileText, 
  HelpCircle, 
  Lightbulb, 
  GraduationCap, 
  Sparkles, 
  AlertTriangle,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Tv,
  Presentation,
  Users,
  Target,
  FileCode,
  Activity,
  CheckSquare,
  TrendingUp,
  Scale
} from "lucide-react";

export default function ProposalView() {
  const [viewMode, setViewMode] = useState<"slides" | "document">("slides");
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [slideshowActive, setSlideshowActive] = useState<boolean>(false);

  // Slide 3: Persona Selection State
  const [selectedPersona, setSelectedPersona] = useState<"alex" | "elena" | "marcus">("alex");

  // Slide 5: Simulated Video Player State
  const [videoPlaying, setVideoPlaying] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [videoCaption, setVideoCaption] = useState<string>("Click Play to begin the simulated technology overview.");
  const videoIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Slide 6: Stack Tech Selection
  const [selectedTech, setSelectedTech] = useState<"canvas" | "recharts" | "gemini" | "react">("canvas");

  // Slide 7: Activities Phase Selection
  const [selectedActivityPhase, setSelectedActivityPhase] = useState<number>(1);

  // Slide 9: Engagement Slider State
  const [engagementRate, setEngagementRate] = useState<number>(75);

  // Slide 10: Balanced Reflection State
  const [reflectionFocus, setReflectionFocus] = useState<"benefits" | "challenges">("benefits");

  // Video player loop simulator
  useEffect(() => {
    if (videoPlaying) {
      videoIntervalRef.current = setInterval(() => {
        setVideoProgress((prev) => {
          const next = prev + 1;
          if (next >= 100) {
            setVideoPlaying(false);
            return 0;
          }
          return next;
        });
      }, 150);
    } else {
      if (videoIntervalRef.current) {
        clearInterval(videoIntervalRef.current);
      }
    }
    return () => {
      if (videoIntervalRef.current) {
        clearInterval(videoIntervalRef.current);
      }
    };
  }, [videoPlaying]);

  // Handle video caption updates based on player progress
  useEffect(() => {
    if (!videoPlaying && videoProgress === 0) {
      setVideoCaption("Press PLAY to start the 2-minute PhysixLab pedagogical pitch.");
      return;
    }
    if (videoProgress < 15) {
      setVideoCaption("Presenter: 'High school kinematics instruction is in crisis. Static formulas leave students disconnected.'");
    } else if (videoProgress < 40) {
      setVideoCaption("Presenter: 'PhysixLab introduces a tactile, sub-second physics loop. Students adjust vectors and observe motion directly.'");
    } else if (videoProgress < 65) {
      setVideoCaption("Presenter: 'Our system instantly couples tactile gameplay on HTML5 Canvas with live coordinate plots via Recharts.'");
    } else if (videoProgress < 85) {
      setVideoCaption("Presenter: 'Meanwhile, server-side Gemini AI evaluates student hypotheses, keeping them scaffolded in their inquiry.'");
    } else {
      setVideoCaption("Presenter: 'The result? Verified mathematical literacy, high engagement, and zero-cost virtual lab replication.'");
    }
  }, [videoProgress, videoPlaying]);

  // Slideshow auto-play controls
  useEffect(() => {
    let slideshowInterval: NodeJS.Timeout | null = null;
    if (slideshowActive) {
      slideshowInterval = setInterval(() => {
        setCurrentSlide((prev) => {
          const next = prev + 1;
          if (next >= 10) {
            setSlideshowActive(false);
            return 0;
          }
          return next;
        });
      }, 7000); // 7 seconds per slide
    }
    return () => {
      if (slideshowInterval) {
        clearInterval(slideshowInterval);
      }
    };
  }, [slideshowActive]);

  const slidesData = [
    {
      id: 0,
      title: "PhysixLab",
      subtitle: "Interactive Mechanics Sandbox with AI Inquiry Scaffolding",
      category: "Project Title",
    },
    {
      id: 1,
      title: "The Learning Problem",
      subtitle: "Critique of Traditional Chalkboard Physics Laboratories",
      category: "Problem Description",
    },
    {
      id: 2,
      title: "Target Learners & Context",
      subtitle: "High School Classrooms and Hybrid Learning Scenarios",
      category: "Target Learners",
    },
    {
      id: 3,
      title: "Formative Curricular Objectives",
      subtitle: "Triangulated Learning Objectives Aligned with CALTech Standards",
      category: "Learning Objectives",
    },
    {
      id: 4,
      title: "Educational Technology Intervention",
      subtitle: "The Kinetic Loop: Connecting Play, Graphs, and Metacognitive AI",
      category: "Educational Technology Explanation",
    },
    {
      id: 5,
      title: "System Stack & Architecture",
      subtitle: "Zero-Latency Canvas Core Integrated with Server-Side Intelligence",
      category: "Technologies Used",
    },
    {
      id: 6,
      title: "Scaffolded Inquiry Challenges",
      subtitle: "Learning Activities Orchestrated Across Three Cognitive Phases",
      category: "Learning Activities",
    },
    {
      id: 7,
      title: "Evidence-Based Assessment Strategy",
      subtitle: "Triangulating Quantitative Play, Qualitative Hypotheses, and Graph Quizzes",
      category: "Assessment and Feedback Strategy",
    },
    {
      id: 8,
      title: "Projected Learning Outcomes",
      subtitle: "Academic Impact, Conceptual Gain Calculations, and STEM Engagements",
      category: "Expected Learning Outcomes",
    },
    {
      id: 9,
      title: "Benefits, Challenges, & Mitigations",
      subtitle: "An Honest Pedagogic Reflection on Implementation and Access Equity",
      category: "Reflection on Benefits and Challenges",
    }
  ];

  // Helper to change slide with boundary check
  const handlePrevSlide = () => {
    setSlideshowActive(false);
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : 9));
  };

  const handleNextSlide = () => {
    setSlideshowActive(false);
    setCurrentSlide((prev) => (prev < 9 ? prev + 1 : 0));
  };

  return (
    <div className="bg-gradient-to-br from-[#121824] to-[#0A0C12] rounded-2xl border border-white/10 p-4 sm:p-6 text-[#E0E2E6] shadow-2xl max-w-5xl mx-auto my-4 overflow-hidden" id="caltech-proposal-card">
      
      {/* Top Deck Banner Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-5">
        <div>
          <span className="px-2.5 py-1 text-[9px] font-semibold rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 uppercase tracking-widest mb-2 inline-block font-mono">
            CALTech Assessment Solution Proposal
          </span>
          <h2 className="text-xl sm:text-2xl font-serif text-white tracking-tight">
            Interactive TEL Solution Blueprint
          </h2>
          <p className="text-white/40 text-xs mt-1 italic font-serif">
            Read our pedagogical design framework via our slide player or full text document.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 text-xs font-semibold shrink-0">
          <button
            id="view-mode-slides"
            onClick={() => setViewMode("slides")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all uppercase tracking-wider font-mono text-[9px] sm:text-[10px] ${
              viewMode === "slides"
                ? "bg-blue-600 text-white shadow-md border border-blue-500/20"
                : "text-white/50 hover:text-white"
            }`}
          >
            <Presentation className="w-3.5 h-3.5" />
            PowerPoint Slide Deck
          </button>
          <button
            id="view-mode-document"
            onClick={() => setViewMode("document")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all uppercase tracking-wider font-mono text-[9px] sm:text-[10px] ${
              viewMode === "document"
                ? "bg-blue-600 text-white shadow-md border border-blue-500/20"
                : "text-white/50 hover:text-white"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Full Document Text
          </button>
        </div>
      </div>

      {/* RENDER MODE A: INTERACTIVE POWERPOINT SLIDESHOW */}
      {viewMode === "slides" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="slides-player-layout">
          
          {/* LEFT COLUMN: Slide Thumbnails List (PowerPoint Sidebar style) */}
          <div className="lg:col-span-3 flex lg:flex-col overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto max-h-[140px] lg:max-h-[440px] gap-2 pr-2 scrollbar-thin scrollbar-thumb-white/10" id="slide-deck-sidebar">
            <span className="hidden lg:block text-[9px] font-bold text-white/30 uppercase tracking-widest mb-1.5 font-mono">
              Presentation Slides ({slidesData.length})
            </span>
            {slidesData.map((slide, idx) => (
              <button
                id={`thumbnail-slide-${idx}`}
                key={slide.id}
                onClick={() => {
                  setCurrentSlide(idx);
                  setSlideshowActive(false);
                }}
                className={`flex items-center gap-2.5 p-2 lg:p-2.5 rounded-xl text-left border shrink-0 lg:shrink transition-all ${
                  currentSlide === idx
                    ? "bg-blue-600/10 border-blue-500 text-white shadow-sm"
                    : "bg-white/5 border-white/5 text-white/50 hover:text-white hover:bg-white/10"
                }`}
              >
                <div className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-mono font-bold ${
                  currentSlide === idx ? "bg-blue-600 text-white" : "bg-[#0A0C12] text-white/40"
                }`}>
                  {idx + 1}
                </div>
                <div className="text-[11px] leading-tight max-w-[120px] lg:max-w-none">
                  <p className="font-semibold truncate uppercase tracking-wider text-[9px] text-blue-400 font-mono">
                    {slide.category}
                  </p>
                  <p className="font-serif truncate text-[10.5px] text-white/80 hidden sm:block">
                    {slide.title}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* RIGHT COLUMN: Active Slide Stage */}
          <div className="lg:col-span-9 flex flex-col justify-between bg-[#0A0C12]/80 rounded-2xl border border-white/10 p-5 sm:p-6 min-h-[380px] lg:min-h-[440px] relative shadow-inner overflow-hidden" id="active-slide-stage">
            
            {/* Active Slide Category & Background Ambient Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full filter blur-3xl pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-[9px] uppercase font-bold tracking-widest text-blue-400 font-mono">
                  Slide {currentSlide + 1} of 10: {slidesData[currentSlide].category}
                </span>
              </div>
              <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded font-mono text-white/40">
                PPT-MODE
              </span>
            </div>

            {/* Slide Content Space with Animation */}
            <div className="flex-1 flex flex-col justify-center py-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  
                  {/* SLIDE 1: PROJECT TITLE COVER */}
                  {currentSlide === 0 && (
                    <div className="text-center py-6 space-y-4">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-blue-600 shadow-md text-white mb-2">
                        <Presentation className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-white tracking-tight leading-tight max-w-xl mx-auto">
                        PhysixLab: Interactive Mechanics Sandbox with AI Inquiry Scaffolding
                      </h3>
                      <p className="text-xs text-white/60 max-w-lg mx-auto leading-relaxed">
                        A modern Technology-Enhanced Learning (TEL) proposal utilizing a sub-second tactile sandbox, dynamic Recharts visuals, and a server-side Socratic AI Agent tutor.
                      </p>
                      
                      <div className="flex flex-wrap justify-center gap-3 pt-2 text-[10px] font-mono text-white/40">
                        <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full">🎓 TARGET: grades 9-12 physics</span>
                        <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full">🛠️ PLATFORM: WEB CLIENT + AI SERVER</span>
                        <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full">📜 PROTOCOL: CALTECH STANDARDS</span>
                      </div>

                      <div className="pt-4">
                        <button
                          id="btn-start-deck"
                          onClick={() => setCurrentSlide(1)}
                          className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider font-mono border border-blue-500/20 shadow-md transition-colors inline-flex items-center gap-2"
                        >
                          Start Presentation <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* SLIDE 2: PROBLEM DESCRIPTION */}
                  {currentSlide === 1 && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-serif font-semibold text-white">Pedagogical Gaps in Classical Mechanics</h4>
                        <p className="text-xs text-white/50 italic font-serif">Why standard classroom formulas and cookbook labs fails deep inquiry:</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
                        <div className="p-3.5 rounded-xl border border-red-500/10 bg-red-950/5 hover:border-red-500/20 transition-all space-y-1">
                          <span className="text-[10px] font-bold text-red-400 font-mono block uppercase">01. Rote Memorization</span>
                          <p className="text-[11px] text-white/70 leading-relaxed">
                            Students look for variables ($d, v_0, t$) and plug them into equations without forming any intuitive mental model of actual trajectory curves.
                          </p>
                        </div>
                        <div className="p-3.5 rounded-xl border border-red-500/10 bg-red-950/5 hover:border-red-500/20 transition-all space-y-1">
                          <span className="text-[10px] font-bold text-red-400 font-mono block uppercase">02. Stubborn Fallacies</span>
                          <p className="text-[11px] text-white/70 leading-relaxed">
                            Core fallacies persist (e.g. \"horizontal force decays over time without drag\") because students cannot easily strip away atmosphere factors in physical labs.
                          </p>
                        </div>
                        <div className="p-3.5 rounded-xl border border-red-500/10 bg-red-950/5 hover:border-red-500/20 transition-all space-y-1">
                          <span className="text-[10px] font-bold text-red-400 font-mono block uppercase">03. Cookbook Inquiries</span>
                          <p className="text-[11px] text-white/70 leading-relaxed">
                            Standard school science labs are rigid recipe instructions proving known values, leaving no space for authentic hypothesizing and engineering.
                          </p>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-blue-600/5 border border-blue-500/10 text-center text-xs text-blue-400">
                        <strong className="font-mono text-[10px] uppercase">Interactive Contrast:</strong> Tap any deficit to read about physical laboratory equipment constraints, or click NEXT to explore target learners.
                      </div>
                    </div>
                  )}

                  {/* SLIDE 3: TARGET LEARNERS */}
                  {currentSlide === 2 && (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h4 className="text-lg font-serif font-semibold text-white">Target Audience & Learner Personas</h4>
                          <p className="text-xs text-white/50 italic font-serif">Grades 9-12 physics classrooms with diverse backgrounds.</p>
                        </div>
                        <span className="text-[9px] font-mono text-white/40 uppercase bg-white/5 px-2 py-1 rounded border border-white/5 shrink-0 self-start">
                          Click Profiles below to inspect adaptive scaffolding
                        </span>
                      </div>

                      {/* Interactive Persona Selector Grid */}
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        {[
                          { id: "alex", label: "Alex", sub: "Kinesthetic Explorer", icon: "🏃" },
                          { id: "elena", label: "Elena", sub: "AP Math Analytical", icon: "📊" },
                          { id: "marcus", label: "Marcus", sub: "Concept-Anxious", icon: "🧠" }
                        ].map((p) => (
                          <button
                            id={`btn-persona-${p.id}`}
                            key={p.id}
                            onClick={() => setSelectedPersona(p.id as any)}
                            className={`p-2 rounded-xl text-center border transition-all ${
                              selectedPersona === p.id 
                                ? "bg-blue-600 border-blue-500 text-white" 
                                : "bg-white/5 border-white/5 text-white/60 hover:bg-white/10"
                            }`}
                          >
                            <span className="text-lg block mb-0.5">{p.icon}</span>
                            <span className="text-[11px] font-bold block">{p.label}</span>
                            <span className="text-[8px] text-white/40 block leading-tight">{p.sub}</span>
                          </button>
                        ))}
                      </div>

                      {/* Active Persona Scaffolding Panel */}
                      <div className="p-3.5 rounded-xl border border-white/10 bg-[#0A0C12] space-y-1.5 animate-fade-in">
                        {selectedPersona === "alex" && (
                          <>
                            <h5 className="text-xs font-bold text-blue-400 font-mono uppercase">Alex's Profile & Scaffolding:</h5>
                            <p className="text-xs text-white/80 leading-relaxed">
                              Alex gets highly distracted by chalkboard formulas. PhysixLab scaffolds Alex with an <strong>Interactive Tactical Sandbox</strong>. Dials allow rapid variable tweaking, providing immediate tactile response and physical intuition of forces.
                            </p>
                          </>
                        )}
                        {selectedPersona === "elena" && (
                          <>
                            <h5 className="text-xs font-bold text-blue-400 font-mono uppercase">Elena's Profile & Scaffolding:</h5>
                            <p className="text-xs text-white/80 leading-relaxed">
                              Elena demands rigid scientific proofs for AP preparation. PhysixLab scaffolds Elena with <strong>Real-time Recharts Graphs</strong> mapping displacement, velocity, and acceleration on micro-second axes to compare with calculus equations.
                            </p>
                          </>
                        )}
                        {selectedPersona === "marcus" && (
                          <>
                            <h5 className="text-xs font-bold text-blue-400 font-mono uppercase">Marcus's Profile & Scaffolding:</h5>
                            <p className="text-xs text-white/80 leading-relaxed">
                              Marcus has math anxiety and gets stuck easily on cookbook tasks. PhysixLab scaffolds Marcus with a friendly <strong>Socratic AI Lab Partner (Dr. Newton)</strong>, guiding Marcus with patient prompts rather than intimidating equation blocks.
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* SLIDE 4: LEARNING OBJECTIVES */}
                  {currentSlide === 3 && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-serif font-semibold text-white">Curricular Learning Objectives (LO)</h4>
                        <p className="text-xs text-white/50 italic font-serif">Aligned directly to Bloom's taxonomy and CALTech assessment rubrics:</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                        <div className="p-3.5 rounded-xl border border-white/5 bg-white/5 space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center text-[10px] font-mono font-bold">LO1</span>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 font-mono">Cognitive: Analyze</span>
                          </div>
                          <h5 className="text-xs font-semibold text-white font-serif">Deconstruct Vectors</h5>
                          <p className="text-[11px] text-white/60 leading-relaxed">
                            Explain horizontal vs vertical vector independence. Prove vertical velocity decays under gravity ($g$) while horizontal is constant in vacuum.
                          </p>
                        </div>
                        <div className="p-3.5 rounded-xl border border-white/5 bg-white/5 space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center text-[10px] font-mono font-bold">LO2</span>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 font-mono">Cognitive: Evaluate</span>
                          </div>
                          <h5 className="text-xs font-semibold text-white font-serif">Scientific Hypothesis</h5>
                          <p className="text-[11px] text-white/60 leading-relaxed">
                            Draft physical predictions on air drag, wind forces, and gravity values. Back with evidentiary coordinate points captured in simulator trials.
                          </p>
                        </div>
                        <div className="p-3.5 rounded-xl border border-white/5 bg-white/5 space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center text-[10px] font-mono font-bold">LO3</span>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 font-mono">Cognitive: Apply</span>
                          </div>
                          <h5 className="text-xs font-semibold text-white font-serif">Kinematic Translation</h5>
                          <p className="text-[11px] text-white/60 leading-relaxed">
                            Map physical flight phases directly to graphical slopes on 2D Recharts tracking curves. Identify peak altitude, flight duration, and ranges.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SLIDE 5: EDUCATIONAL TECHNOLOGY EXPLANATION */}
                  {currentSlide === 4 && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-serif font-semibold text-white">Educational Technology Explanation</h4>
                        <p className="text-xs text-white/50 italic font-serif">The Pedagogical Loop: Coupling tactile sandboxes, visual analytics, and metacognitive AI.</p>
                      </div>

                      {/* Simulated Interactive Video Presentation */}
                      <div className="bg-[#0A0C12] border border-white/10 rounded-xl p-3 space-y-2 max-w-xl mx-auto" id="simulated-video-container">
                        <div className="flex items-center justify-between border-b border-white/10 pb-1.5 text-[9px] font-mono text-white/40">
                          <span className="flex items-center gap-1.5 text-blue-400 font-bold uppercase">
                            <Tv className="w-3.5 h-3.5" /> Media: Simulated Pitch Video
                          </span>
                          <span>Time: {Math.floor(videoProgress / 3.3).toString().padStart(2, "0")}s / 30s</span>
                        </div>

                        {/* Animated Video Frame */}
                        <div className="relative w-full h-28 bg-[#121824] rounded-lg overflow-hidden flex flex-col justify-center items-center">
                          {/* Audio React Waves */}
                          {videoPlaying && (
                            <div className="absolute bottom-2 left-3 flex gap-0.5 items-end h-6 text-blue-400/30">
                              <span className="w-1 bg-blue-500 animate-pulse h-4" />
                              <span className="w-1 bg-blue-500 animate-pulse h-6 delay-75" />
                              <span className="w-1 bg-blue-500 animate-pulse h-3 delay-150" />
                              <span className="w-1 bg-blue-500 animate-pulse h-5" />
                            </div>
                          )}

                          {/* Presenter Avatar */}
                          <div className="flex items-center gap-3 bg-white/5 px-4 py-2.5 rounded-xl border border-white/10 z-10">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-blue-600 flex items-center justify-center font-bold text-white text-sm">
                              N
                            </div>
                            <div>
                              <p className="text-[10px] font-mono font-semibold text-white">Dr. Newton's TEL Pitch</p>
                              <p className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Interactive Video Narrator</p>
                            </div>
                          </div>

                          {/* Play overlay button */}
                          {!videoPlaying && (
                            <button
                              id="btn-play-video"
                              onClick={() => setVideoPlaying(true)}
                              className="absolute inset-0 bg-[#0A0C12]/75 hover:bg-[#0A0C12]/60 transition-colors flex items-center justify-center gap-2 text-xs font-bold font-mono tracking-widest text-white uppercase"
                            >
                              <Play className="w-8 h-8 text-blue-400 fill-blue-400" /> Play Video Pitch
                            </button>
                          )}
                        </div>

                        {/* Player Controls */}
                        <div className="flex items-center gap-3">
                          <button
                            id="btn-toggle-video-state"
                            onClick={() => setVideoPlaying(!videoPlaying)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/5"
                          >
                            {videoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                          </button>
                          
                          {/* Timeline Tracker */}
                          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 transition-all" style={{ width: `${videoProgress}%` }} />
                          </div>

                          <button
                            id="btn-rewind-video"
                            onClick={() => {
                              setVideoProgress(0);
                              setVideoPlaying(false);
                            }}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/5"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Closed Caption Box */}
                        <div className="bg-[#121824] p-2.5 rounded-lg border border-white/5 min-h-[46px] text-[10.5px] italic text-white/80 leading-relaxed font-serif text-center flex items-center justify-center">
                          "{videoCaption}"
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SLIDE 6: TECHNOLOGIES USED */}
                  {currentSlide === 5 && (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h4 className="text-lg font-serif font-semibold text-white">System Architecture & Tech Stack</h4>
                          <p className="text-xs text-white/50 italic font-serif">Robust client sandboxing engineered with intelligent backend verification:</p>
                        </div>
                        <span className="text-[9px] font-mono text-white/40 uppercase bg-white/5 px-2 py-1 rounded border border-white/5 shrink-0 self-start">
                          Select components to view code detail
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-1">
                        {/* Selector Stack Column */}
                        <div className="md:col-span-4 flex flex-col gap-1.5">
                          {[
                            { id: "canvas", label: "HTML5 Canvas", desc: "Physics Sandbox core", icon: <Cpu className="w-3.5 h-3.5" /> },
                            { id: "recharts", label: "Recharts Engine", desc: "Live Vector Plotter", icon: <TrendingUp className="w-3.5 h-3.5" /> },
                            { id: "gemini", label: "Gemini AI", desc: "Socratic Mentor Backend", icon: <Sparkles className="w-3.5 h-3.5" /> },
                            { id: "react", label: "React & Tailwind", desc: "Modern UI State", icon: <FileCode className="w-3.5 h-3.5" /> }
                          ].map((t) => (
                            <button
                              id={`btn-tech-${t.id}`}
                              key={t.id}
                              onClick={() => setSelectedTech(t.id as any)}
                              className={`flex items-center gap-2 p-2 rounded-xl text-left border text-xs font-mono transition-all ${
                                selectedTech === t.id 
                                  ? "bg-blue-600 border-blue-500 text-white" 
                                  : "bg-white/5 border-white/5 text-white/50 hover:bg-white/10"
                              }`}
                            >
                              <span className={selectedTech === t.id ? "text-white" : "text-blue-400"}>
                                {t.icon}
                              </span>
                              <div>
                                <p className="font-semibold text-[11px] leading-tight">{t.label}</p>
                                <p className="text-[9px] text-white/40 leading-tight mt-0.5">{t.desc}</p>
                              </div>
                            </button>
                          ))}
                        </div>

                        {/* Detail Stack View */}
                        <div className="md:col-span-8 p-3.5 rounded-xl border border-white/10 bg-[#0A0C12] flex flex-col justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between border-b border-white/5 pb-1.5 text-[10px] font-mono">
                              <span className="font-bold text-blue-400 uppercase tracking-widest">
                                {selectedTech === "canvas" && "HTML5 CANVAS MECHANICS"}
                                {selectedTech === "recharts" && "RECHARTS COORDINATE POPULATOR"}
                                {selectedTech === "gemini" && "SERVER-SIDE GEMINI API INTEGRATION"}
                                {selectedTech === "react" && "MODULAR COMPONENT ARCHITECTURE"}
                              </span>
                              <span className="text-white/30 font-light">SYSTEM_NODE</span>
                            </div>

                            {selectedTech === "canvas" && (
                              <p className="text-xs text-white/80 leading-relaxed font-serif">
                                Driven by a custom, sub-second 60FPS physics ticker incorporating Euler numeric integration. It models realistic gravitational degradation (y_i = y_prev + v_y * dt + 0.5 * a_y * dt^2) while mapping crosswinds, surface altitudes, and air resistance parameters dynamically.
                              </p>
                            )}
                            {selectedTech === "recharts" && (
                              <p className="text-xs text-white/80 leading-relaxed font-serif">
                                Recharts parses the array of coordinates snapshot at 0.05-second ticks. It avoids direct DOM manipulations and creates SVG curves representing velocity vectors and spatial height curves, letting students map flight phases cleanly.
                              </p>
                            )}
                            {selectedTech === "gemini" && (
                              <p className="text-xs text-white/80 leading-relaxed font-serif">
                                Implemented inside server-side proxies (e.g. <code>server.ts</code>) using the official <code>@google/genai</code> SDK. Dr. Newton analyzes written student prose alongside telemetry vectors and outputs Socratic hints to avoid cheat behavior.
                              </p>
                            )}
                            {selectedTech === "react" && (
                              <p className="text-xs text-white/80 leading-relaxed font-serif">
                                Reusable, clean React functional code split modularly across specific files (e.g. <code>SimulatorCanvas.tsx</code>, <code>AIPartner.tsx</code>, <code>RechartsGraphs.tsx</code>) to preserve CPU bounds, optimize state renders, and handle responsive mobile targets.
                              </p>
                            )}
                          </div>

                          <div className="pt-2 border-t border-white/5 text-[9px] font-mono text-white/40 flex justify-between">
                            <span>Status: COMPILATION VERIFIED</span>
                            <span className="text-emerald-400 font-bold">● ONLINE</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SLIDE 7: LEARNING ACTIVITIES */}
                  {currentSlide === 6 && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-serif font-semibold text-white">Scaffolded Inquiry Challenges</h4>
                        <p className="text-xs text-white/50 italic font-serif">Orchestrating three progressive laboratory activities to drive concept mastery:</p>
                      </div>

                      {/* Timeline flow header */}
                      <div className="flex items-center justify-between bg-white/5 p-1 rounded-xl border border-white/10 text-[9.5px] font-mono">
                        {[
                          { step: 1, label: "PHASE 1: TARGET SANDBOX" },
                          { step: 2, label: "PHASE 2: FRICITON INQUIRY" },
                          { step: 3, label: "PHASE 3: SOCRATIC DEBATE" }
                        ].map((p) => (
                          <button
                            id={`btn-phase-step-${p.step}`}
                            key={p.step}
                            onClick={() => setSelectedActivityPhase(p.step)}
                            className={`flex-1 py-1 text-center rounded-lg transition-all ${
                              selectedActivityPhase === p.step 
                                ? "bg-blue-600 text-white font-bold" 
                                : "text-white/50 hover:text-white"
                            }`}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>

                      {/* Display Screen */}
                      <div className="p-3.5 rounded-xl border border-white/10 bg-[#0A0C12] space-y-2 animate-fade-in">
                        {selectedActivityPhase === 1 && (
                          <>
                            <div className="flex justify-between items-center text-[10px] font-mono border-b border-white/5 pb-1">
                              <span className="font-bold text-blue-400 uppercase">Interactive Target Practicing (AP/Conceptual)</span>
                              <span className="text-white/40">LO1 - Motion Deconstruction</span>
                            </div>
                            <p className="text-xs text-white/80 leading-relaxed">
                              Students adjust initial velocity ($v_0$) and angle ($\theta$) on varied planetary terrains (Earth, Moon, Mars). They must hit targets located at varied ranges, verifying kinematics calculations (like projectile ranges) directly.
                            </p>
                          </>
                        )}
                        {selectedActivityPhase === 2 && (
                          <>
                            <div className="flex justify-between items-center text-[10px] font-mono border-b border-white/5 pb-1">
                              <span className="font-bold text-blue-400 uppercase">Air Resistance & Terminal Velocity Sandbox</span>
                              <span className="text-white/40">LO2 - Inquiry-Based Hypothesizing</span>
                            </div>
                            <p className="text-xs text-white/80 leading-relaxed">
                              Students formulate a physical prediction about terminal velocity on heavy vs light projectiles. They manipulate friction/wind dials, run trial snapshots, collect data coordinate trends, and submit logs to Dr. Newton.
                            </p>
                          </>
                        )}
                        {selectedActivityPhase === 3 && (
                          <>
                            <div className="flex justify-between items-center text-[10px] font-mono border-b border-white/5 pb-1">
                              <span className="font-bold text-blue-400 uppercase">The Socratic AI Dialogue Board</span>
                              <span className="text-white/40">LO3 - Conceptual Paradox Evaluation</span>
                            </div>
                            <p className="text-xs text-white/80 leading-relaxed">
                              Students engage in analytical debate with our AI mentor on classic mechanics paradoxes (e.g., bullet drop paradox). Dr. Newton uses Socratic dialogue steps to help students self-correct misconceptions.
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* SLIDE 8: ASSESSMENT STRATEGY */}
                  {currentSlide === 7 && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-serif font-semibold text-white">Triangulated Assessment & Feedback Strategy</h4>
                        <p className="text-xs text-white/50 italic font-serif">Providing absolute proof of conceptual mechanics mastery via three tools:</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
                        <div className="p-3.5 rounded-xl border border-white/10 bg-white/5 flex flex-col justify-between">
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-blue-400 font-mono block uppercase">01. Quant Lab Logs</span>
                            <h5 className="text-xs font-semibold text-white">Target Challenges</h5>
                            <p className="text-[10.5px] text-white/60 leading-relaxed">
                              Pre-loaded simulator targets score students on scientific trial-and-error, awarding visual validation checkmarks upon target strikes.
                            </p>
                          </div>
                          <span className="text-[9px] text-white/40 block mt-2 font-mono">Weighting: 30% Formative</span>
                        </div>

                        <div className="p-3.5 rounded-xl border border-white/10 bg-white/5 flex flex-col justify-between">
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-blue-400 font-mono block uppercase">02. Qual AI Rubric</span>
                            <h5 className="text-xs font-semibold text-white">Socratic Evaluation</h5>
                            <p className="text-[10.5px] text-white/60 leading-relaxed">
                              Gemini API grades student hypotheses based on scientific reasoning, vocabulary usage, and correct mapping of empirical data.
                            </p>
                          </div>
                          <span className="text-[9px] text-white/40 block mt-2 font-mono">Weighting: 40% Metacognitive</span>
                        </div>

                        <div className="p-3.5 rounded-xl border border-white/10 bg-white/5 flex flex-col justify-between">
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-blue-400 font-mono block uppercase">03. Concept Quizzes</span>
                            <h5 className="text-xs font-semibold text-white">Instant Diagnostics</h5>
                            <p className="text-[10.5px] text-white/60 leading-relaxed">
                              Fast multiple-choice conceptual quizzes mapping directly to kinematics graphs, offering immediate feedback explanatory popups.
                            </p>
                          </div>
                          <span className="text-[9px] text-white/40 block mt-2 font-mono">Weighting: 30% Cognitive Check</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SLIDE 9: EXPECTED LEARNING OUTCOMES */}
                  {currentSlide === 8 && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-serif font-semibold text-white">Expected Outcomes & Cohort Impact</h4>
                        <p className="text-xs text-white/50 italic font-serif">Simulate cohort results based on expected student engagement:</p>
                      </div>

                      {/* Cohort Simulator Interactive Slider */}
                      <div className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-3">
                        <div className="flex justify-between items-center">
                          <label className="text-[11px] font-semibold text-blue-400 block font-mono uppercase tracking-wider">
                            Simulated Student Engagement Rate
                          </label>
                          <span className="font-mono text-white text-xs bg-blue-600 px-2 py-0.5 rounded font-bold">
                            {engagementRate}%
                          </span>
                        </div>
                        <input
                          id="slider-engagement"
                          type="range"
                          min="10"
                          max="100"
                          value={engagementRate}
                          onChange={(e) => setEngagementRate(Number(e.target.value))}
                          className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                      </div>

                      {/* Metric Growth Gauges */}
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="p-2.5 rounded-xl border border-white/5 bg-[#0A0C12]/40">
                          <span className="text-xl font-mono font-bold text-emerald-400">
                            +{Math.round(engagementRate * 0.45)}%
                          </span>
                          <p className="text-[9px] uppercase font-bold text-white/30 tracking-wider mt-0.5 font-mono">
                            Concept Gains
                          </p>
                        </div>
                        <div className="p-2.5 rounded-xl border border-white/5 bg-[#0A0C12]/40">
                          <span className="text-xl font-mono font-bold text-blue-400">
                            {Math.round(engagementRate * 0.94)}%
                          </span>
                          <p className="text-[9px] uppercase font-bold text-white/30 tracking-wider mt-0.5 font-mono">
                            Lab Completion
                          </p>
                        </div>
                        <div className="p-2.5 rounded-xl border border-white/5 bg-[#0A0C12]/40">
                          <span className="text-xl font-mono font-bold text-amber-400">
                            {Math.max(1, Math.round(engagementRate * 0.12))}
                          </span>
                          <p className="text-[9px] uppercase font-bold text-white/30 tracking-wider mt-0.5 font-mono">
                            AI Chats / Std.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SLIDE 10: REFLECTION BENEFITS & CHALLENGES */}
                  {currentSlide === 9 && (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h4 className="text-lg font-serif font-semibold text-white">Pedagogical Reflection (Scale Balance)</h4>
                          <p className="text-xs text-white/50 italic font-serif">Critically weighing benefits against real-world integration friction:</p>
                        </div>
                        
                        {/* Selector Focus */}
                        <div className="flex bg-white/5 p-0.5 rounded-lg border border-white/10 text-[9px] font-mono self-start">
                          <button
                            id="btn-focus-benefits"
                            onClick={() => setReflectionFocus("benefits")}
                            className={`px-2 py-0.5 rounded ${reflectionFocus === "benefits" ? "bg-blue-600 text-white" : "text-white/40"}`}
                          >
                            BENEFITS
                          </button>
                          <button
                            id="btn-focus-challenges"
                            onClick={() => setReflectionFocus("challenges")}
                            className={`px-2 py-0.5 rounded ${reflectionFocus === "challenges" ? "bg-blue-600 text-white" : "text-white/40"}`}
                          >
                            CHALLENGES
                          </button>
                        </div>
                      </div>

                      {/* Animated balance display */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                        <div className="md:col-span-4 text-center p-3.5 bg-white/5 rounded-xl border border-white/10 flex flex-col justify-center items-center min-h-[110px]">
                          <Scale className={`w-8 h-8 transition-transform duration-500 ${
                            reflectionFocus === "benefits" ? "rotate-[-10deg] text-emerald-400" : "rotate-[10deg] text-red-400"
                          }`} />
                          <span className="text-[10px] font-mono uppercase font-bold mt-2 text-white/40">
                            Scale Bias: {reflectionFocus === "benefits" ? "Inquiry Weighted" : "Equity Weighted"}
                          </span>
                        </div>

                        <div className="md:col-span-8 p-3.5 rounded-xl border border-white/10 bg-[#0A0C12] space-y-2 min-h-[110px] flex flex-col justify-center">
                          {reflectionFocus === "benefits" ? (
                            <ul className="space-y-1.5 text-xs text-white/80 font-serif">
                              <li>• <strong>Absolute Physical Safety:</strong> Zero accidents in laboratory projectile firing.</li>
                              <li>• <strong>Zero Cost Replication:</strong> Eliminates hundreds of dollars in school mechanical air tracks.</li>
                              <li>• <strong>Infinite Repetitions:</strong> Fast reset loops support personalized adaptive learning rates.</li>
                            </ul>
                          ) : (
                            <ul className="space-y-1.5 text-xs text-white/80 font-serif">
                              <li>• <strong>Gamification Drift Bias:</strong> Students might tweak knobs like a game rather than studying vector trends. <em>Mitigation: Scaffolded target parameters.</em></li>
                              <li>• <strong>Digital Access Equity:</strong> Not all students possess high-bandwidth internet. <em>Mitigation: Lightweight browser client assets.</em></li>
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slide Player Bottom Navigation Footer */}
            <div className="border-t border-white/10 pt-4 mt-4 flex items-center justify-between">
              
              {/* Play/Pause Autoplay Slideshow */}
              <button
                id="btn-slideshow-autoplay"
                onClick={() => setSlideshowActive(!slideshowActive)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[9.5px] font-bold font-mono tracking-wider uppercase transition-colors ${
                  slideshowActive 
                    ? "bg-emerald-600/25 border border-emerald-500/30 text-emerald-300" 
                    : "bg-white/5 border border-white/10 text-white/70 hover:bg-white/10"
                }`}
              >
                {slideshowActive ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-emerald-400" />
                    AUTOPLAYING
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    AUTOPLAY SLIDESHOW
                  </>
                )}
              </button>

              {/* Progress Dot Indicator Bar */}
              <div className="hidden sm:flex items-center gap-1.5">
                {slidesData.map((_, idx) => (
                  <button
                    id={`dot-nav-slide-${idx}`}
                    key={idx}
                    onClick={() => {
                      setCurrentSlide(idx);
                      setSlideshowActive(false);
                    }}
                    className={`h-2 rounded-full transition-all ${
                      currentSlide === idx ? "w-5 bg-blue-500" : "w-2 bg-white/20 hover:bg-white/45"
                    }`}
                  />
                ))}
              </div>

              {/* Back / Forward Controls */}
              <div className="flex items-center gap-2">
                <button
                  id="btn-prev-slide"
                  onClick={handlePrevSlide}
                  className="p-1.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  id="btn-next-slide"
                  onClick={handleNextSlide}
                  className="p-1.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* RENDER MODE B: DETAILED SCROLLABLE DOCUMENT TEXT */}
      {viewMode === "document" && (
        <div className="space-y-6 max-h-[580px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10" id="formal-document-view">
          
          {/* Cover & General Metadata */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 text-center max-w-xl mx-auto">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1 font-mono">Formal Solution Blueprint</h4>
            <h3 className="text-xl font-serif text-white tracking-tight leading-snug">
              PhysixLab: Interactive Mechanics Sandbox with AI Inquiry Scaffolding
            </h3>
            <p className="text-xs text-white/70 leading-relaxed italic font-serif">
              A comprehensive Technology-Enhanced Learning (TEL) proposal submitting a virtual mechanics playground, realtime graphics plotting, and server-side Socratic mentorship.
            </p>
          </div>

          {/* Section 1: Title and Target Learners */}
          <div className="space-y-3.5 border-b border-white/5 pb-4">
            <h4 className="text-sm font-bold uppercase text-blue-400 font-mono tracking-wider flex items-center gap-1.5">
              <Award className="w-4.5 h-4.5" /> 1. Project Title & Target Learners
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-white/5 bg-white/5">
                <h5 className="font-semibold text-white text-xs mb-1 font-serif">Educational Environment Setup:</h5>
                <p className="text-xs text-white/60 leading-relaxed">
                  Hybrid, blended, or online high school science classrooms (Grades 9-12). It replaces high-cost air tracks, photogate timers, and ball launchers, requiring only a browser to execute experiments.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-white/5 bg-white/5">
                <h5 className="font-semibold text-white text-xs mb-1 font-serif">Target Learner Demographics:</h5>
                <p className="text-xs text-white/60 leading-relaxed">
                  High school students enrolled in conceptual, college-preparatory, or AP Physics modules. Incorporates adaptive scaffolding to engage kinesthetic, analytical, and math-anxious learners alike.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2: Problem Description */}
          <div className="space-y-3.5 border-b border-white/5 pb-4">
            <h4 className="text-sm font-bold uppercase text-blue-400 font-mono tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4.5 h-4.5 text-red-400" /> 2. The Learning Problem
            </h4>
            <p className="text-xs text-white/70 leading-relaxed">
              Traditional kinematics instructions are static and symbols-heavy. Students memorize algebraic formulae ($d = v_0 t + \frac{1}{2} a t^2$) to fulfill exams, without grasping physical force independence. Common fallacies (e.g. impetus force theories) remain uncorrected because school physical labs cannot isolate atmospheric drag vectors. Furthermore, most lab programs are rigid cookbook recipe lists, omitting scientific hypothesis testing and iterative model adjustments.
            </p>
          </div>

          {/* Section 3: Learning Objectives */}
          <div className="space-y-3.5 border-b border-white/5 pb-4">
            <h4 className="text-sm font-bold uppercase text-blue-400 font-mono tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-4.5 h-4.5" /> 3. Formative Curricular Objectives
            </h4>
            <ul className="space-y-2 text-xs text-white/70 leading-relaxed font-serif">
              <li>• <strong>LO1 (Analyze):</strong> Deconstruct the vertical and horizontal parameters of flight vectors, demonstrating how horizontal velocity persists constant in vacuums.</li>
              <li>• <strong>LO2 (Evaluate):</strong> Draft scientific hypotheses regarding terminal velocities on heavy vs light projectiles and local planetary gravities, testing assumptions using quantitative data snapshots.</li>
              <li>• <strong>LO3 (Apply):</strong> Translate real flight phases directly to coordinates on live Recharts graphing axes, matching mechanical events with graphical slopes.</li>
            </ul>
          </div>

          {/* Section 4: Educational Technology Explanation */}
          <div className="space-y-3.5 border-b border-white/5 pb-4">
            <h4 className="text-sm font-bold uppercase text-blue-400 font-mono tracking-wider flex items-center gap-1.5">
              <Cpu className="w-4.5 h-4.5" /> 4. Educational Technology Explanation
            </h4>
            <p className="text-xs text-white/70 leading-relaxed">
              Educational Technology bridges algebraic concepts and tactile mechanics via the <strong>Kinetic Inquiry Loop</strong>. PhysixLab uses an active HTML5 Canvas core to provide instant visual flight vectors. Live Recharts snapshot charts decouple formula variables from algebraic calculations, enabling immediate graph comprehension. Simultaneously, server-side Gemini Socratic AI tutors analyze written student arguments, offering personal guidance without revealing solution keys.
            </p>
          </div>

          {/* Section 5: Technologies Used */}
          <div className="space-y-3.5 border-b border-white/5 pb-4">
            <h4 className="text-sm font-bold uppercase text-blue-400 font-mono tracking-wider flex items-center gap-1.5">
              <FileCode className="w-4.5 h-4.5" /> 5. Technologies Used
            </h4>
            <ul className="space-y-2 text-xs text-white/70 leading-relaxed font-mono">
              <li>• <strong>HTML5 Canvas:</strong> Renders 60FPS physics integration solvers supporting custom atmospheric drag parameters.</li>
              <li>• <strong>Recharts Engine:</strong> Decoupled snapshot vectors plotting live coordinates of vertical/horizontal displacement.</li>
              <li>• <strong>Gemini Server Proxy API:</strong> Invokes Socratic LLM diagnostics securely using server-side key parameters.</li>
              <li>• <strong>React 19 & Tailwind CSS:</strong> Zero-bloat modular layouts optimized for desktop precision and mobile viewports.</li>
            </ul>
          </div>

          {/* Section 6: Learning Activities */}
          <div className="space-y-3.5 border-b border-white/5 pb-4">
            <h4 className="text-sm font-bold uppercase text-blue-400 font-mono tracking-wider flex items-center gap-1.5">
              <Activity className="w-4.5 h-4.5" /> 6. Structured Learning Activities
            </h4>
            <div className="space-y-2.5">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <strong className="text-white text-xs block font-serif">Activity 1: Projectile Target Practice (Quantitative Calibration)</strong>
                <p className="text-[11px] text-white/60 mt-1">Students analyze kinematics equations to predict launch velocities on Earth, Moon, and Mars terrains, validating math parameters directly in the tactical sandbox.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <strong className="text-white text-xs block font-serif">Activity 2: Drag Coefficient Inquiry (Hypothesis Testing)</strong>
                <p className="text-[11px] text-white/60 mt-1">Students draft hypotheses comparing atmospheric drag friction on various projectile densities, executing sandbox trials and submitting findings to Dr. Newton.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <strong className="text-white text-xs block font-serif">Activity 3: Socratic Dialogue & Debate (Conceptual Synthesis)</strong>
                <p className="text-[11px] text-white/60 mt-1">Students explore physics paradoxes with our AI Lab tutor, leveraging guided prompts to self-correct deep physical misunderstandings.</p>
              </div>
            </div>
          </div>

          {/* Section 7: Assessment and Feedback Strategy */}
          <div className="space-y-3.5 border-b border-white/5 pb-4">
            <h4 className="text-sm font-bold uppercase text-blue-400 font-mono tracking-wider flex items-center gap-1.5">
              <CheckSquare className="w-4.5 h-4.5" /> 7. Assessment & Feedback Framework
            </h4>
            <p className="text-xs text-white/70 leading-relaxed">
              Student mastery is verified through multi-modal triangulation: Formative Lab logs grade tactile target captures (30% weight); Metacognitive AI hypothesis rubrics evaluate scientific logic and evidence synthesis (40% weight); Cognitive multiple-choice quizzes verify immediate graph reading competencies (30% weight).
            </p>
          </div>

          {/* Section 8: Expected Learning Outcomes */}
          <div className="space-y-3.5 border-b border-white/5 pb-4">
            <h4 className="text-sm font-bold uppercase text-blue-400 font-mono tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-4.5 h-4.5" /> 8. Expected Learning Outcomes
            </h4>
            <ul className="space-y-1.5 text-xs text-white/70 font-serif">
              <li>• <strong>+40% Mechanics Score Gains:</strong> Expected increase in conceptual and mathematical mechanics metrics.</li>
              <li>• <strong>Active Scientific Inquiry Autonomy:</strong> Shift from standard variable guessing to robust hypothesis-proving reasoning.</li>
              <li>• <strong>Higher STEM Course Retention:</strong> Gamified simulations inspire long-term student curiosity.</li>
            </ul>
          </div>

          {/* Section 9: Reflection on Benefits and Challenges */}
          <div className="space-y-3.5 pb-4">
            <h4 className="text-sm font-bold uppercase text-blue-400 font-mono tracking-wider flex items-center gap-1.5">
              <Scale className="w-4.5 h-4.5" /> 9. Reflection on Benefits & Challenges
            </h4>
            <p className="text-xs text-white/70 leading-relaxed">
              <strong>Benefits:</strong> Absolute classroom safety, zero costs for physics mechanical setups, and infinite, rapid trial reset loops which speed up concept retention. <br /><br />
              <strong>Challenges & Mitigations:</strong> Gamification bias represents a real issue if students treat the sandbox as a random gaming toy. Mitigated by linking targets directly to mandatory lab activities. Broadband access inequalities are solved by maintaining lightweight client assets runnable on standard mobile viewports.
            </p>
          </div>

        </div>
      )}

    </div>
  );
}
