import React, { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Target, Award, ShieldAlert, Sparkles } from "lucide-react";
import { SimulationParams, SimPoint } from "../types";

interface SimulatorCanvasProps {
  params: SimulationParams;
  onSimulationTick: (points: SimPoint[]) => void;
  onSimulationComplete: (hitTarget: boolean, finalPoint: SimPoint) => void;
  onParamsChange: (params: SimulationParams) => void;
}

export default function SimulatorCanvas({
  params,
  onSimulationTick,
  onSimulationComplete,
  onParamsChange,
}: SimulatorCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 350 });
  const [isSimulating, setIsSimulating] = useState(false);
  const [hasLaunched, setHasLaunched] = useState(false);
  
  // Physics running state refs to prevent React state closure issues in animation frames
  const simStateRef = useRef<{
    active: boolean;
    x: number;
    y: number;
    vx: number;
    vy: number;
    points: SimPoint[];
    time: number;
  }>({
    active: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    points: [],
    time: 0,
  });

  // Handle Container Resizing
  useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setDimensions({
          width: Math.max(width, 300),
          height: Math.max(height, 250),
        });
      }
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const scaleX = dimensions.width / 150; // 150 meters full range
  const scaleY = (dimensions.height - 50) / 60; // 60 meters vertical range

  // Get physics coordinates to canvas coordinates
  const getCanvasCoords = (x: number, y: number) => {
    const originX = 40;
    const originY = dimensions.height - 40;
    return {
      cx: originX + x * scaleX,
      cy: originY - y * scaleY,
    };
  };

  // Reset function
  const resetSimulation = () => {
    simStateRef.current = {
      active: false,
      x: 0,
      y: 0.1,
      vx: 0,
      vy: 0,
      points: [],
      time: 0,
    };
    setIsSimulating(false);
    setHasLaunched(false);
    onSimulationTick([]);
    drawInitialState();
  };

  // Draw initial scene
  const drawInitialState = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear
    ctx.clearRect(0, 0, dimensions.width, dimensions.height);

    // Sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, dimensions.height);
    skyGrad.addColorStop(0, "#0A0C12"); // deep body dark
    skyGrad.addColorStop(1, "#111827"); // midnight slate
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, dimensions.width, dimensions.height);

    // Draw coordinate grids
    ctx.strokeStyle = "rgba(148, 163, 184, 0.05)";
    ctx.lineWidth = 1;
    // vertical lines
    for (let m = 20; m < 150; m += 20) {
      const { cx } = getCanvasCoords(m, 0);
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, dimensions.height - 40);
      ctx.stroke();
      
      // Label meters
      ctx.fillStyle = "rgba(148, 163, 184, 0.3)";
      ctx.font = "9px monospace";
      ctx.fillText(`${m}m`, cx - 10, dimensions.height - 25);
    }
    // horizontal lines
    for (let m = 10; m < 60; m += 10) {
      const { cy } = getCanvasCoords(0, m);
      ctx.beginPath();
      ctx.moveTo(40, cy);
      ctx.lineTo(dimensions.width, cy);
      ctx.stroke();

      // Label meters
      ctx.fillStyle = "rgba(148, 163, 184, 0.3)";
      ctx.font = "9px monospace";
      ctx.fillText(`${m}m`, 15, cy + 3);
    }

    // Draw Ground
    ctx.fillStyle = "#1e293b"; // ground top
    ctx.fillRect(0, dimensions.height - 40, dimensions.width, 40);
    ctx.fillStyle = "#0f172a"; // ground base
    ctx.fillRect(0, dimensions.height - 20, dimensions.width, 20);

    // Draw Launcher (Cannon)
    const startCoords = getCanvasCoords(0, 0);
    const angleRad = (params.angle * Math.PI) / 180;
    const barrelLength = 25;
    const barrelX = startCoords.cx + Math.cos(angleRad) * barrelLength;
    const barrelY = startCoords.cy - Math.sin(angleRad) * barrelLength;

    ctx.strokeStyle = "#60A5FA"; // blue-400
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(startCoords.cx, startCoords.cy);
    ctx.lineTo(barrelX, barrelY);
    ctx.stroke();

    // Launcher wheel/base
    ctx.fillStyle = "#3B82F6"; // blue-500
    ctx.beginPath();
    ctx.arc(startCoords.cx, startCoords.cy, 8, 0, Math.PI * 2);
    ctx.fill();

    // Draw Target Zone
    const targetLeft = getCanvasCoords(params.targetDistance - params.targetSize / 2, 0);
    const targetRight = getCanvasCoords(params.targetDistance + params.targetSize / 2, 0);
    
    // Draw Target Banner
    ctx.fillStyle = "rgba(96, 165, 250, 0.15)"; // blue-400 transparent
    ctx.fillRect(targetLeft.cx, targetLeft.cy - 12, targetRight.cx - targetLeft.cx, 12);
    
    // Target outline
    ctx.strokeStyle = "#60A5FA"; // blue-400
    ctx.lineWidth = 2;
    ctx.strokeRect(targetLeft.cx, targetLeft.cy - 12, targetRight.cx - targetLeft.cx, 12);

    // Bullseye line
    const targetCenter = getCanvasCoords(params.targetDistance, 0);
    ctx.fillStyle = "#3B82F6"; // blue-500
    ctx.beginPath();
    ctx.arc(targetCenter.cx, targetCenter.cy - 6, 4, 0, Math.PI * 2);
    ctx.fill();

    // Target Label
    ctx.fillStyle = "#93C5FD"; // blue-300
    ctx.font = "bold 9px sans-serif";
    ctx.fillText("TARGET", targetCenter.cx - 18, targetCenter.cy - 18);
  };

  // Re-draw initial scene on changes of params or dimensions
  useEffect(() => {
    if (!isSimulating) {
      drawInitialState();
    }
  }, [params, dimensions, isSimulating]);

  // Start the physical simulation
  const launchSimulation = () => {
    if (isSimulating) return;

    // Setup initial state
    const angleRad = (params.angle * Math.PI) / 180;
    const vx0 = params.velocity * Math.cos(angleRad);
    const vy0 = params.velocity * Math.sin(angleRad);

    simStateRef.current = {
      active: true,
      x: 0,
      y: 0.1, // slightly above ground to start
      vx: vx0,
      vy: vy0,
      points: [],
      time: 0,
    };

    setIsSimulating(true);
    setHasLaunched(true);

    const dt = 0.016; // 60 FPS delta
    let lastTime = performance.now();

    const animate = () => {
      const state = simStateRef.current;
      if (!state.active) return;

      const g = params.gravity;
      const windSpeed = params.wind;
      const dragCoeff = params.drag;

      // 1. Calculate accelerations
      // Drag is proportional to square of relative velocity with respect to the air medium (wind)
      const relVx = state.vx - windSpeed;
      const relVy = state.vy;
      const relSpeed = Math.sqrt(relVx * relVx + relVy * relVy);
      
      // Drag force acts opposite to the relative velocity vector
      const ax = -dragCoeff * relVx * relSpeed;
      const ay = -g - dragCoeff * relVy * relSpeed;

      // 2. Update positions using Euler-Cromer integration (more stable)
      state.vx += ax * dt;
      state.vy += ay * dt;
      state.x += state.vx * dt;
      state.y += state.vy * dt;
      state.time += dt;

      // Append data point
      const currentPoint: SimPoint = {
        time: state.time,
        x: state.x,
        y: Math.max(state.y, 0),
        vx: state.vx,
        vy: state.vy,
        ax,
        ay,
      };
      state.points.push(currentPoint);

      // Trigger tick callback with updated points
      onSimulationTick([...state.points]);

      // Render updated frame
      renderFrame(state.points, currentPoint);

      // 3. Collision with Ground check
      if (state.y <= 0 && state.time > 0.05) {
        state.active = false;
        setIsSimulating(false);

        // Determine if it hit the target
        const distanceToTargetCenter = Math.abs(state.x - params.targetDistance);
        const isHit = distanceToTargetCenter <= params.targetSize / 2;

        onSimulationComplete(isHit, currentPoint);
        return;
      }

      // 4. Out of bounds checking (right edge threshold)
      if (state.x > 150) {
        state.active = false;
        setIsSimulating(false);
        onSimulationComplete(false, currentPoint);
        return;
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  };

  // Render a specific frame in flight
  const renderFrame = (points: SimPoint[], current: SimPoint) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Standard background drawing
    drawInitialState();

    // Draw Trajectory Line
    if (points.length > 1) {
      ctx.beginPath();
      ctx.strokeStyle = "rgba(96, 165, 250, 0.8)"; // blue-400
      ctx.lineWidth = 2.5;
      ctx.setLineDash([1, 1]); // dashed path
      const first = getCanvasCoords(points[0].x, points[0].y);
      ctx.moveTo(first.cx, first.cy);

      for (let i = 1; i < points.length; i++) {
        const p = getCanvasCoords(points[i].x, points[i].y);
        ctx.lineTo(p.cx, p.cy);
      }
      ctx.stroke();
      ctx.setLineDash([]); // restore solid
    }

    // Draw active Projectile
    const { cx, cy } = getCanvasCoords(current.x, current.y);
    ctx.fillStyle = "#60A5FA"; // blue-400
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Draw Velocity Vector indicator on the active ball
    const vecScale = 1.5; // multiplier for vector rendering
    ctx.strokeStyle = "#10B981"; // emerald-500
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + current.vx * vecScale, cy - current.vy * vecScale);
    ctx.stroke();

    // Draw vector arrow head
    const angle = Math.atan2(-current.vy, current.vx);
    ctx.fillStyle = "#10B981";
    ctx.beginPath();
    ctx.moveTo(cx + current.vx * vecScale, cy - current.vy * vecScale);
    ctx.lineTo(
      cx + current.vx * vecScale - 6 * Math.cos(angle - Math.PI / 6),
      cy - current.vy * vecScale - 6 * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
      cx + current.vx * vecScale - 6 * Math.cos(angle + Math.PI / 6),
      cy - current.vy * vecScale - 6 * Math.sin(angle + Math.PI / 6)
    );
    ctx.fill();
  };

  return (
    <div className="flex flex-col gap-4 w-full h-full" id="simulator-canvas-root">
      {/* Simulation Stage Container */}
      <div 
        ref={containerRef}
        className="relative w-full h-[280px] sm:h-[350px] rounded-2xl overflow-hidden border border-white/10 shadow-inner bg-[#0A0C12]"
      >
        <canvas 
          id="physics-canvas"
          ref={canvasRef} 
          width={dimensions.width} 
          height={dimensions.height}
          className="block w-full h-full"
        />

        {/* Dashboard floating parameters */}
        <div className="absolute top-3 left-4 flex gap-2 pointer-events-none">
          <div className="bg-[#0A0C12]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex flex-col">
            <span className="text-[9px] text-white/40 uppercase tracking-wider font-semibold font-mono">Gravity</span>
            <span className="text-xs font-mono font-bold text-white">{params.gravity.toFixed(1)} m/s²</span>
          </div>
          {params.drag > 0 && (
            <div className="bg-[#0A0C12]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex flex-col">
              <span className="text-[9px] text-white/40 uppercase tracking-wider font-semibold font-mono">Air Drag</span>
              <span className="text-xs font-mono font-bold text-blue-400">{(params.drag * 100).toFixed(0)}%</span>
            </div>
          )}
          {params.wind !== 0 && (
            <div className="bg-[#0A0C12]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex flex-col">
              <span className="text-[9px] text-white/40 uppercase tracking-wider font-semibold font-mono">Crosswind</span>
              <span className="text-xs font-mono font-bold text-[#60A5FA]">{params.wind > 0 ? `→ ${params.wind}` : `← ${Math.abs(params.wind)}`} m/s</span>
            </div>
          )}
        </div>

        {/* Controls Overlay inside simulator */}
        <div className="absolute bottom-3 right-4 flex gap-2">
          {!hasLaunched ? (
            <button
              id="btn-launch-sim"
              onClick={launchSimulation}
              disabled={isSimulating}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow-lg transition-colors border border-blue-500/20 uppercase tracking-wider font-mono text-[10px]"
            >
              <Play className="w-3 h-3 fill-white" />
              Launch Projectile
            </button>
          ) : (
            <button
              id="btn-reset-sim"
              onClick={resetSimulation}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 active:bg-white/20 text-white/80 font-semibold text-xs px-4 py-2 rounded-xl shadow-lg transition-colors border border-white/10 uppercase tracking-wider font-mono text-[10px]"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Simulation
            </button>
          )}
        </div>
      </div>

      {/* Control Dial Parameters Sliders */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
        <div>
          <label className="text-[11px] font-semibold text-white/40 block mb-1 flex justify-between">
            <span>Velocity ($v_0$)</span>
            <span className="font-mono text-white text-xs">{params.velocity} m/s</span>
          </label>
          <input
            id="slider-velocity"
            type="range"
            min="5"
            max="45"
            step="1"
            value={params.velocity}
            disabled={isSimulating}
            onChange={(e) => onParamsChange({ ...params, velocity: Number(e.target.value) })}
            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-50"
          />
        </div>

        <div>
          <label className="text-[11px] font-semibold text-white/40 block mb-1 flex justify-between">
            <span>Angle ($\theta$)</span>
            <span className="font-mono text-white text-xs">{params.angle}°</span>
          </label>
          <input
            id="slider-angle"
            type="range"
            min="0"
            max="90"
            step="5"
            value={params.angle}
            disabled={isSimulating}
            onChange={(e) => onParamsChange({ ...params, angle: Number(e.target.value) })}
            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-50"
          />
        </div>

        <div>
          <label className="text-[11px] font-semibold text-white/40 block mb-1 flex justify-between">
            <span>Celestial Gravity</span>
            <span className="font-mono text-white text-xs">{params.gravity.toFixed(1)} m/s²</span>
          </label>
          <select
            id="select-gravity"
            value={params.gravity}
            disabled={isSimulating}
            onChange={(e) => onParamsChange({ ...params, gravity: Number(e.target.value) })}
            className="w-full text-xs font-semibold bg-[#0A0C12] text-white/80 py-1.5 px-2 rounded-lg border border-white/10 focus:outline-none focus:border-blue-500 disabled:opacity-50"
          >
            <option value="9.8">Earth (9.8 m/s²)</option>
            <option value="1.6">Moon (1.6 m/s²)</option>
            <option value="3.7">Mars (3.7 m/s²)</option>
            <option value="24.8">Jupiter (24.8 m/s²)</option>
          </select>
        </div>

        <div>
          <label className="text-[11px] font-semibold text-white/40 block mb-1 flex justify-between">
            <span>Target Distance</span>
            <span className="font-mono text-white text-xs">{params.targetDistance} m</span>
          </label>
          <input
            id="slider-target"
            type="range"
            min="20"
            max="140"
            step="5"
            value={params.targetDistance}
            disabled={isSimulating}
            onChange={(e) => onParamsChange({ ...params, targetDistance: Number(e.target.value) })}
            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-50"
          />
        </div>
      </div>
    </div>
  );
}
