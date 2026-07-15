import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of GoogleGenAI to prevent startup crashes if GEMINI_API_KEY is missing
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("Warning: GEMINI_API_KEY is not defined. AI features will run in sandbox mode with helper answers.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// REST API for Physics Lab Partner / Hypothesis Evaluator
app.post("/api/physics-chat", async (req, res) => {
  try {
    const { message, history, context } = req.body;
    
    // Check if key is available
    if (!process.env.GEMINI_API_KEY) {
      // Return a simulated, helpful, educational response if no API key is set
      return res.json({
        reply: `[Demo Mode - No API Key Found] Hello! I'm your AI Physics Lab Partner. To enable full interactive AI guidance, please configure your GEMINI_API_KEY in the Secrets panel.\n\nIn the meantime, based on your current experiment (Gravity: ${context?.gravity || 'unknown'} m/s², Angle: ${context?.angle || 'unknown'}°, Velocity: ${context?.velocity || 'unknown'} m/s), your observations are highly relevant. When you change variables like gravity, you are modifying the downward force of acceleration ($F = mg$). Thus, a higher gravity pull shortens the flight time and reduces maximum height because the upward momentum is depleted much faster!`,
        demo: true
      });
    }

    const ai = getAIClient();
    
    // Construct rich context for the AI educator
    const systemInstruction = `You are "Dr. Newton", an enthusiastic, encouraging, and highly knowledgeable High School Physics Lab Partner and Instructor. 
Your goal is to guide students (Grades 9-12) through kinematics and projectile mechanics. 
You must:
1. Praise their scientific curiosity and use constructive, scaffolded inquiry (ask guiding questions rather than just giving direct answers).
2. Format equations in clean LaTeX or markdown (e.g., use standard equations like $v = u + at$ or $d = vt + \\frac{1}{2}at^2$).
3. Relate physics theory directly to their active experiment parameters provided in the request context.
4. Keep explanations clear, readable, visually engaging with bullet points, and highly positive! Avoid overly complex college-level tensor calculus unless asked, keeping the tone perfect for high schoolers.`;

    // Map history to parts or contents structure
    // Let's use simple prompt construction or chat history
    let promptContext = "Here is the current state of the student's physics simulator:\n";
    if (context) {
      promptContext += `- Parameter Set: ${context.labTitle || 'Newtonian Sandbox'}\n`;
      promptContext += `- Initial Velocity ($v_0$): ${context.velocity} m/s\n`;
      promptContext += `- Launch Angle ($\\theta$): ${context.angle}°\n`;
      promptContext += `- Gravity ($g$): ${context.gravity} m/s²\n`;
      promptContext += `- Air Resistance (Drag coefficient): ${context.drag || 0}\n`;
      promptContext += `- Wind Speed ($w$): ${context.wind || 0} m/s\n`;
      promptContext += `- Target Distance: ${context.targetDistance || 'N/A'} m\n`;
      promptContext += `- Last Launch Result: ${context.hitTarget ? 'Target Hit!' : 'Missed Target'}\n`;
      if (context.maxHeight) {
        promptContext += `- Max Height reached: ${context.maxHeight.toFixed(2)} m, Range reached: ${context.range?.toFixed(2)} m\n`;
      }
    }
    
    if (context?.activity === "hypothesis") {
      promptContext += `\n[ACTION REQUIRED] The student has submitted a scientific hypothesis to be graded/reviewed. Here is their written hypothesis:\n"${message}"\nPlease evaluate their physical explanation of the concepts. Highlight what they got right, point out any misconceptions gently, and give them a structured "Scientific Badge" score (e.g., "Emerging Physicist", "Hypothesis Hero", "Inquiry Expert") with specific tips on how to refine their hypothesis using the active parameters.`;
    } else {
      promptContext += `\n[STUDENT MESSAGE] ${message}`;
    }

    // Assemble the conversation history if present
    const chatSession = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    // Send history to pre-populate if needed, but for simplicity let's feed it into a rich message
    let combinedMessage = "";
    if (history && history.length > 0) {
      combinedMessage += "Previous conversation context:\n";
      history.slice(-6).forEach((h: { sender: string; text: string }) => {
        combinedMessage += `${h.sender === 'user' ? 'Student' : 'Dr. Newton'}: ${h.text}\n`;
      });
      combinedMessage += "\nNow address the following current update:\n";
    }
    combinedMessage += promptContext;

    const response = await chatSession.sendMessage({
      message: combinedMessage
    });

    res.json({
      reply: response.text,
      demo: false
    });
  } catch (error: any) {
    console.error("Gemini API Error in server.ts:", error);
    res.status(500).json({ 
      error: "Failed to communicate with AI Lab Partner.", 
      details: error.message,
      demo: true,
      reply: "Oops, Dr. Newton's sensor wires got a bit tangled! (Failed to fetch AI reply). Don't worry, you can still play with the interactive physics simulator and complete the lab exercises offline!"
    });
  }
});

// Setup dev server or prod build serving
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

start();
