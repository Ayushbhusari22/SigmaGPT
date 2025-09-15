import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config(); // Load .env

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function main () {
    // Pick a model
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    // Send a prompt
    const result = await model.generateContent("Explain how AI works in a few words");

    // Print response
    console.log(result.response.text());
}

main().catch(console.error);
