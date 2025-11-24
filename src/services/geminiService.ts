import { GoogleGenAI } from "@google/genai";
import { GeneratorFormState, CreationMode, ActivityType } from "../types";

const buildPrompt = (form: GeneratorFormState, variationIndex: number = 0): string => {
  const { 
    quantity, 
    activityType, 
    theme, 
    artStyle, 
    detailLevel, 
    ethnicity, 
    mood, 
    pageSize, 
    borderStyle,
    creationMode,
    includeAnswerKey
  } = form;

  // FIX: Force quantity to 1 in the prompt text if mode is Quick Create
  const effectiveQuantity = creationMode === CreationMode.Quick ? 1 : quantity;

  // Answer Key Instruction
  let answerKeyInstruction = "";
  if (includeAnswerKey) {
    answerKeyInstruction = "LAYOUT: Split the page vertically. Left side: The unsolved activity. Right side (smaller): The solved answer key. Label them 'Activity' and 'Answer Key'.";
  } else {
    answerKeyInstruction = "LAYOUT: Single full-page activity sheet.";
  }

  let prompt = `You are an expert AI artist creating high-quality printable activity pages.
  
Create a ${activityType} image.
Theme: ${theme}
Art Style: ${artStyle}
Complexity: ${detailLevel}
Mood: ${mood}
Border: ${borderStyle}

TECHNICAL REQUIREMENTS:
- Black and white line art ONLY.
- High contrast.
- White background.
- Professional vector style illustration.
- ${answerKeyInstruction}

SPECIFIC RULES FOR ${activityType.toUpperCase()}:

`;

  // Visual-first prompts for better generation
  switch (activityType) {
    case ActivityType.Coloring:
      prompt += `- Create a beautiful, clean black and white coloring page.
- Subject: ${theme}.
- Lines must be closed (no gaps) to allow for coloring.
- Vary the thickness of lines: ${detailLevel === 'Simple (young children)' ? 'Thick, bold lines' : 'Fine, intricate lines'}.
- NO shading, NO greyscale. Pure black lines on white.`;
      break;

    case ActivityType.Maze:
      prompt += `- Create a top-down view of a ${detailLevel} maze.
- clearly marked 'START' and 'END' points.
- The maze walls should form a shape related to: ${theme}.
- Ensure paths are clear and high-contrast.
- If Answer Key is requested, show the solution path line in the answer section.`;
      break;

    case ActivityType.WordSearch:
      prompt += `- Create a visual representation of a Word Search puzzle.
- A clear grid of uppercase letters in the center.
- A list of theme words (${theme}) displayed clearly at the bottom.
- STYLE: Clean, sans-serif, legible letters. 
- IMPORTANT: This is an image generation. Make the letters look crisp and distinct, like a printed page.`;
      break;

    case ActivityType.DotToDot:
      prompt += `- Create a numbered dot-to-dot puzzle.
- The dots should vaguely outline: ${theme}.
- Numbers should be small and legible next to dots.
- Style: ${artStyle}.`;
      break;

    case ActivityType.SpotDifference:
      prompt += `- Create two side-by-side images that look nearly identical.
- Subject: ${theme}.
- Include 5-10 small differences between the left and right image (missing items, changed patterns).
- Layout: Split panel (Left vs Right).`;
      break;

    case ActivityType.Crossword:
      prompt += `- Create a crossword puzzle grid layout.
- Standard black and white crossword grid structure.
- Numbered boxes.
- Title at top: '${theme} Crossword'.
- Decoration: Small ${theme} illustrations around the border.`;
      break;

    case ActivityType.Tracing:
      prompt += `- Create a tracing worksheet.
- Subject: ${theme}.
- Use dashed/dotted lines for the main shapes/characters to allow tracing.
- Include directional arrows for guidance if applicable.
- Style: educational and clear.`;
      break;

    case ActivityType.Sudoku:
      prompt += `- Create a Sudoku puzzle grid.
- 9x9 grid with clear borders.
- Some cells filled with numbers (1-9), others empty.
- Title: 'Sudoku'.
- Decorate the margins with ${theme} line art.`;
      break;

    case ActivityType.HiddenPictures:
      prompt += `- Create a 'Hidden Picture' puzzle scene.
- Main Scene: ${theme}.
- Hide 8-10 small objects naturally within the line art (e.g., a spoon hidden in a tree trunk).
- Show a key at the bottom showing what objects to find.
- Style: Detailed line art.`;
      break;
  }

  if (creationMode === CreationMode.Batch && quantity > 1) {
    prompt += `\n\nVariation ${variationIndex + 1}: Make this unique from previous versions.`;
  }

  return prompt;
};

export const generateImage = async (form: GeneratorFormState, variationIndex: number = 0): Promise<string> => {
  // Support both REACT_APP_API_KEY (CRA) and API_KEY (Node/Other)
  const apiKey = process.env.REACT_APP_API_KEY || process.env.API_KEY;

  if (!apiKey) {
    throw new Error("API Key is missing. Please check your configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const finalPrompt = buildPrompt(form, variationIndex);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: finalPrompt,
          },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    // Check for safety blocks or refusals
    if (response.candidates?.[0]?.finishReason) {
         if (response.candidates[0].finishReason === 'SAFETY') {
             throw new Error("The generation was blocked due to safety settings. Please try a different theme.");
         }
    }

    throw new Error("The AI successfully processed the request but did not return an image. This might be due to high demand. Please try again.");

  } catch (error: any) {
    console.error("Gemini Generation Error:", error);
    
    if (error.message.includes("API Key")) {
        throw new Error("Invalid or missing API Key.");
    }
    
    // Pass through custom errors or create a generic one
    throw new Error(error.message || "An unexpected error occurred while communicating with the AI. Please try again.");
  }
};