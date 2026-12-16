
import { GoogleGenAI } from "@google/genai";


const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing from backend/.env");
  }

  return new GoogleGenAI({ apiKey });
};

export const generateTaskContent = async (req, res) => {
  try {
    const { title, type } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a task title."
      });
    }

    if (!["description", "subtasks"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Type must be description or subtasks."
      });
    }

    let prompt;

    if (type === "description") {
      prompt = `
        Write a clear and practical task description
        for this task: "${title}".

        Keep it concise and explain the main objective.
      `;
    } else {
      prompt = `
        Break this task into 4 to 6 small, actionable subtasks:
        "${title}".

        Return only a valid JSON array of strings.
        Example: ["Understand requirements", "Complete implementation"].
      `;
    }

    const ai = getAIClient();

   const response = await ai.models.generateContent({
  model: "gemini-3.5-flash-lite",
  contents: prompt
});
    const generatedContent = response.text?.trim();

    if (!generatedContent) {
      throw new Error("Gemini returned an empty response.");
    }

    let result = generatedContent;

    if (type === "subtasks") {
      const cleanedContent = generatedContent
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

      result = JSON.parse(cleanedContent);

      if (
        !Array.isArray(result) ||
        !result.every(item => typeof item === "string")
      ) {
        throw new Error("Invalid subtask response from AI.");
      }
    }

    return res.status(200).json({
      success: true,
      type,
      result
    });

  } catch (error) {
    console.error("AI generation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate content. Please try again."
    });
  }
};
