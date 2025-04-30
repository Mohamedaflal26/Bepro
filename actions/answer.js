"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { db } from "@/lib/prisma"; // Assuming you're using Prisma for user management
import { auth } from "@clerk/nextjs/server";

// Initialize GoogleGenerativeAI with the API key from environment variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const fetchAnswer = async (question) => {
  try {
    // Get the userId from Clerk authentication
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    // Fetch user details from the database (if needed for context, like industry insights)
    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
      include: { industryInsight: true }, // Optional: Include any relevant user context
    });

    if (!user) throw new Error("User not found");

    // Refined prompt to generate a cleaner and classier response
    const prompt = `
      You are an expert in the ${user.industry} industry. Please answer the following question in a structured, professional, and easy-to-read format.

      Question:"${question}"

      Response:

      Introduction:
      - Provide a brief overview of the topic.

      - Explain why this is relevant in the ${user.industry} industry.

      Key Insights:
      - List the most important insights using bullet points.

      - Keep each point clear and concise.

      - Add relevant industry-specific details.

      Conclusion:
      - Summarize the key takeaways.
      
      - Provide any recommendations or next steps.

      Additional Information (if necessary):
      - Mention any extra context, emerging trends, or useful insights.

      Ensure the response is structured cleanly without unnecessary symbols like bold markers or numbers. Use proper headings and spacing to improve readability. Avoid long paragraphs and keep it visually elegant.
    `;

    // Generate response from AI
    const result = await model.generateContent(prompt);
    const response = result.response;

    // Return formatted response
    return response.text().trim();
  } catch (error) {
    console.error("Error fetching answer:", error.response ? error.response.data : error.message || error);
    return "Sorry, I couldn't process your request. Please try again later.";
  }
};
