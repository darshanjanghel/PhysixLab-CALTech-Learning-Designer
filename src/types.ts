/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SimulationParams {
  velocity: number;      // initial velocity (m/s)
  angle: number;         // launch angle (degrees)
  gravity: number;       // acceleration due to gravity (m/s²)
  drag: number;          // drag coefficient
  wind: number;          // wind speed (m/s) positive is right, negative is left
  targetDistance: number;// target position on ground (m)
  targetSize: number;    // width of target zone (m)
}

export interface SimPoint {
  time: number;          // elapsed time (s)
  x: number;             // position x (m)
  y: number;             // position y (m)
  vx: number;            // velocity x (m/s)
  vy: number;            // velocity y (m/s)
  ax: number;            // acceleration x (m/s²)
  ay: number;            // acceleration y (m/s²)
}

export interface LabActivity {
  id: string;
  title: string;
  description: string;
  objective: string;
  setupParams: Partial<SimulationParams>;
  successCondition: (lastPoint: SimPoint, params: SimulationParams) => boolean;
  successText: string;
  hints: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
  isHypothesisReview?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
