"use server"

import { generateText } from "ai"
import { defaultModel } from "@/lib/ai"
import { prisma } from "@/lib/db"
import { auth } from "@/auth"

export async function generateLinkedInPost(dateStr: string) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Please log in first to generate a LinkedIn post!" }

  const startOfDay = new Date(dateStr)
  startOfDay.setHours(0, 0, 0, 0)
  
  const endOfDay = new Date(dateStr)
  endOfDay.setHours(23, 59, 59, 999)

  const logs = await prisma.entry.findMany({
    where: {
      userId: session.user.id,
      createdAt: {
        gte: startOfDay,
        lte: endOfDay,
      }
    }
  })

  if (logs.length === 0) {
    return { error: "No logs found for this date. Add some logs before generating a post!" }
  }

  // Group logs by category
  const logsByCategory: Record<string, typeof logs> = {}
  logs.forEach(l => {
    if (!logsByCategory[l.category]) logsByCategory[l.category] = []
    logsByCategory[l.category].push(l)
  })

  const generatedPosts = await Promise.all(
    Object.entries(logsByCategory).map(async ([category, catLogs]) => {
      const logTexts = catLogs.map(l => `- [${l.type}] ${l.content}`).join("\n")
      
      const prompt = `
You are an expert LinkedIn ghostwriter. Your goal is to write posts that DO NOT sound like typical AI-generated content and are TECHNICALLY FLAWLESS.
Turn the following daily logs about "${category}" into ONE highly engaging, authentic LinkedIn post.

CRITICAL RULES:
1. STRICT TECHNICAL ACCURACY (DO NOT HALLUCINATE): Never invent technical bugs, solutions, or concepts that aren't directly supported by the logs. Do not mix unrelated concepts (e.g., don't use 'dependency arrays' to explain 'memoization'). If the log is brief, focus on the process rather than inventing fake technical details.
2. NO CLICHES OR TROPES: Avoid overused developer tropes like "I stumbled upon StackOverflow," "the penny dropped," "aha moment," or "I'm excited to share."
3. BE CONCRETE, NOT DRAMATIC: Do not write fictional drama like "I reread the docs twice" or "optimized my code for hours" unless explicitly stated in the logs. Explain exactly what happened and the actual takeaway.
4. BREAK THE AI PATTERN: Avoid the predictable "Problem -> Frustration -> Aha Moment -> Question" structure. Write naturally, as if recounting a real day at work to a senior engineer.
5. MAX 2 EMOJIS: Keep it professional and human. 1 or 2 emojis maximum.
6. HIGHLY RELEVANT ENDING: End with a specific question that directly connects to the exact technical challenge or topic discussed in the post. Do not ask disconnected generic questions.

Write in a conversational, slightly unpolished tone that sounds like a real developer sharing a raw experience. Keep it concise.

Daily Logs:
${logTexts}
      `

      const { text } = await generateText({
        model: defaultModel,
        prompt,
        temperature: 0.7,
      })

      return { category, text }
    })
  )

  return { posts: generatedPosts }
}

export async function generateWeeklySummary() {
  const session = await auth()
  if (!session?.user?.id) return "Please log in first to generate a weekly summary!"

  // Fetch logs for the last 7 days
  const startOfWeek = new Date()
  startOfWeek.setDate(startOfWeek.getDate() - 7)

  const logs = await prisma.entry.findMany({
    where: {
      userId: session.user.id,
      createdAt: {
        gte: startOfWeek,
      }
    },
    orderBy: { createdAt: "asc" }
  })

  if (logs.length === 0) {
    return "No logs found for the past week. Get to work!"
  }

  const logTexts = logs.map(l => `- [${new Date(l.createdAt).toLocaleDateString()}] [${l.category}] ${l.content}`).join("\n")

  const prompt = `
You are an executive assistant. Synthesize the following logs from the past week into a concise, encouraging weekly review.
Highlight major themes, key accomplishments, and suggest a focus area for next week.

Weekly Logs:
${logTexts}
  `

  const { text } = await generateText({
    model: defaultModel,
    prompt,
  })

  return text
}
