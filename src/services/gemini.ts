/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getWorkoutTip(exerciseName: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide one quick, professional coaching tip for the exercise: ${exerciseName}. Focus on safety or common mistakes. Keep it under 20 words.`,
    });
    return response.text || "Keep your form tight and stay hydrated!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Focus on controlled movements and breathing.";
  }
}

export async function suggestWorkout(muscleGroups: string[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Create a quick 3-exercise workout routine for focus on: ${muscleGroups.join(', ')}. 
      For each, list:
      - Exercise Name
      - Sets x Reps
      Keep it very concise.`,
    });
    return response.text || "Consult the library for a custom plan.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Try doing 3 sets of 10 for your favorite exercises today!";
  }
}
