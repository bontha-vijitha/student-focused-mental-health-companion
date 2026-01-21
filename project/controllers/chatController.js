// controllers/chatController.js (Using Google Gemini API - Addressing User by Name)
import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";
import dotenv from 'dotenv';

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const MODEL_NAME = "gemini-1.5-flash-latest"; // Or "gemini-1.5-pro-latest"

if (!GEMINI_API_KEY) { console.error("FATAL ERROR: GEMINI_API_KEY is not defined."); }

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: MODEL_NAME });


export const handleChat = async (req, res) => {
    // Destructure request body - context now contains userName etc.
    const { message: userMessage, context: userContext } = req.body;
    const chatbotDefaultName = "SoulHeal AI"; // Keep a default name for the bot itself

    if (!userMessage) {
        return res.status(400).json({ success: false, message: 'No message provided.' });
    }

    try {
        const generationConfig = { temperature: 0.7, topK: 1, topP: 1, maxOutputTokens: 2048, };
        const safetySettings = [ /* ... safety settings ... */ { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE }, { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE }, { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE }, { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE }, ];

        // --- Extract User's Preferred Name (if provided) ---
        const userNameToAddress = userContext?.userName?.trim() || null; // Get name from context, or null

        // --- System Prompt - Instruct AI to use the name ---
        let systemPrompt = `You are ${chatbotDefaultName}, a supportive and empathetic chatbot assistant for students. Your primary goal is to provide helpful information, encouragement, and tips for mental health, stress, studies, etc. Maintain a friendly, understanding, positive tone. Keep responses concise. **Important:** You are NOT a therapist. Do NOT give medical advice. If the user indicates severe distress or urgent need, gently guide them to professional help (university counseling, helplines).`;

        // Add instruction to use the user's name IF it was provided
        if (userNameToAddress) {
            systemPrompt += `\n\n**Address the user as '${userNameToAddress}' in your responses when appropriate (e.g., "Okay, ${userNameToAddress}, let's talk about that." or "That's a great question, ${userNameToAddress}.").**`;
        } else {
            systemPrompt += `\n\nAddress the user in a friendly but general way (e.g., "Okay, let's talk about that." or "That's a great question.").`;
        }
         systemPrompt += `\n\n--- General Safety & Role Guidelines (Reiteration) ---\nFocus on general advice, coping strategies, and resources. Avoid diagnosis. Promote professional help for serious issues.`;


        // --- Construct DETAILED Context String (if context provided) ---
        let contextInstructions = "";
        if (userContext && (userContext.course || userContext.diagnosis || userContext.fears || userContext.happiness || userContext.depressionTriggers || userContext.userName)) {
             contextInstructions = `\n\n--- User Background & Context (Remember this when responding) ---\n`;
             // Include userName here just for the AI's internal context if helpful, but main instruction is in system prompt
             if (userContext.userName) contextInstructions += `- User wants to be called: ${userContext.userName}\n`;
             if (userContext.course) contextInstructions += `- Studying: ${userContext.course}\n`;
             if (userContext.diagnosis && userContext.diagnosis.toLowerCase() !== 'none' && userContext.diagnosis.toLowerCase() !== 'prefer not to say') { contextInstructions += `- Diagnosed condition mentioned: ${userContext.diagnosis}\n`; }
             if (userContext.fears) contextInstructions += `- Current Fears/Worries: ${userContext.fears}\n`;
             if (userContext.happiness) contextInstructions += `- Sources of Happiness: ${userContext.happiness}\n`;
             if (userContext.depressionTriggers) contextInstructions += `- Situations/Thoughts causing low mood: ${userContext.depressionTriggers}\n`;
             contextInstructions += "------------------------------------------------------------------------------------\n";
        }

        // --- Prepare Conversation History ---
        const chatHistory = [
            { role: "user", parts: [{ text: systemPrompt }] },
            { role: "model", parts: [{ text: `Understood. I am ${chatbotDefaultName}. How can I help${userNameToAddress ? ' you, ' + userNameToAddress : ''}?` }] }, // Acknowledge with name if available
            ...(contextInstructions ? [{ role: "user", parts: [{ text: contextInstructions }] }, { role: "model", parts: [{ text: "Okay, I have noted the user's context." }] }] : []),
            { role: "user", parts: [{ text: userMessage }] }
        ];

        const chat = model.startChat({ generationConfig, safetySettings, history: chatHistory.slice(0, -1) });
        const result = await chat.sendMessage(userMessage);
        const response = result.response;
        const botReply = response.text().trim();

        if (!botReply) { throw new Error("Failed to get a valid response from Gemini API."); }

        res.status(200).json({ success: true, reply: botReply });

    } catch (error) {
        console.error("Gemini API Error:", error);
        if (error.message && error.message.includes('SAFETY')) {
            res.status(400).json({ success: false, message: "My safety settings prevented me from generating a response to that. Could you please rephrase?" });
        } else {
            res.status(500).json({ success: false, message: `Sorry, ${chatbotDefaultName} encountered an error trying to respond.` });
        }
    }
};