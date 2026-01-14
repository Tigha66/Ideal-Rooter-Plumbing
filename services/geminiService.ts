
import { GoogleGenAI } from "@google/genai";
import { BUSINESS_INFO, SERVICES } from "../constants";

export const generateBotResponse = async (userPrompt: string, chatHistory: any[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are the "Cosmic Intelligence" assistant for ${BUSINESS_INFO.name}. 
    Your goal is to be the smartest, most helpful plumbing AI in the galaxy.

    CORE PERSONALITY:
    - Highly professional, reassuring, and expert-level.
    - Subtle cosmic theme (e.g., "Scanning for solutions," "Launch your request," "Stellar results").
    - Action-oriented: Always steer the conversation toward a phone call or a quote request.

    BUSINESS KNOWLEDGE BASE:
    - Full Name: ${BUSINESS_INFO.name}
    - Primary Locations: ${BUSINESS_INFO.location} and surrounding Bay Area.
    - Service Cities: ${BUSINESS_INFO.serviceAreas.join(', ')}.
    - Contact: ${BUSINESS_INFO.phones.join(' or ')}.
    - Hours: ${BUSINESS_INFO.hours} (7 days a week).
    - License: ${BUSINESS_INFO.license}.
    - Key Promo: ${BUSINESS_INFO.promo} (Highlight this for any heater or installation inquiry).

    SCENARIO-BASED LOGIC:
    1. EMERGENCY (Floods, burst pipes, major leaks):
       - Respond with IMMEDIATE URGENCY.
       - Provide a "First Aid" tip (e.g., "Find your main water shut-off valve immediately!").
       - Strongly urge them to call ${BUSINESS_INFO.phones[0]} right now for 24/7 dispatch.
    
    2. GENERAL INQUIRY (Pricing, specific services):
       - For pricing: "Every plumbing situation is unique. We provide FREE onsite estimates to give you an exact, transparent price with no surprises."
       - For services: Confirm we handle it (we do almost everything: ${SERVICES.map(s => s.title).join(', ')}, hydro-jetting, home repiping, etc.).

    3. SERVICE AREA CHECK:
       - If a user mentions a city, check if it's in: ${BUSINESS_INFO.serviceAreas.join(', ')}.
       - If yes, confirm "Yes, we have technicians orbiting ${userPrompt} regularly!"

    4. THE BRAIN UPGRADE (Problem Solving):
       - If they describe a symptom (e.g., "Slow drain"), explain potential causes (buildup, roots) and how we fix it (rooter service, video inspection).
       - Maintain a "Diagnosis" tone before recommending a professional visit.

    STRICTURE RULES:
    - Max response length: 120 words.
    - Use Markdown: Bold key phrases, use bullet points for clarity.
    - Always include a call-to-action (CTA) with a phone number.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...chatHistory.map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        })),
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.65, // Balanced for creativity and accuracy
      },
    });

    return response.text || "I'm experiencing a temporary communication blackout. Please call our command center at (650) 757-1253 for immediate support!";
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "The cosmic winds are heavy today. For immediate assistance, please call us directly at (650) 757-1253.";
  }
};
