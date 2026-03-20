import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();


const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL
})


export async function generateContent(topic) {
  const prompt = `
  You are a professional teacher.

  Explain this topic clearly:
  ${topic}

  Format:
  - Explanation
  - Example
  - Summary
  `

  const model = "openai:openai/gpt-5.4"

  const response = await openai.chat.completions.create({
    model,
    messages: [
      {role: "system", content: "You are a helpful teacher who explains topics clearly."},
      {role: "user", content: prompt}
    ]
  })


  return response.choices[0].message.content
}