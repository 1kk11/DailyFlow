"use client"

import * as React from "react"
import { MessageSquare, CalendarRange } from "lucide-react"
import { generateLinkedInPost, generateWeeklySummary } from "../ai-actions"

export default function AITools() {
  const [result, setResult] = React.useState<string | null>(null)
  const [linkedinPosts, setLinkedinPosts] = React.useState<{category: string, text: string}[] | null>(null)
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [activeGenerator, setActiveGenerator] = React.useState<"linkedin" | "weekly" | null>(null)
  const [linkedinDate, setLinkedinDate] = React.useState<string>(new Date().toISOString().split('T')[0])

  const handleGenerateLinkedIn = async () => {
    setIsGenerating(true)
    setResult(null)
    setLinkedinPosts(null)
    try {
      const response = await generateLinkedInPost(linkedinDate)
      if (response.error) {
        setResult(response.error)
      } else if (response.posts) {
        setLinkedinPosts(response.posts)
      }
    } catch (err) {
      console.error(err)
      setResult("Error generating post. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleGenerateWeekly = async () => {
    setIsGenerating(true)
    setResult(null)
    setLinkedinPosts(null)
    try {
      const text = await generateWeeklySummary()
      setResult(text)
    } catch (err) {
      console.error(err)
      setResult("Error generating summary. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <>
      <div className="section-title">Generators</div>
      
      {activeGenerator === null && (
        <div className="tool-grid">
          <div className="tool-card" onClick={() => setActiveGenerator("linkedin")}>
            <div className="ticon" style={{ background: "var(--indigo-bg)", color: "var(--indigo)" }}>
              <MessageSquare className="icon" />
            </div>
            <div className="ttitle">LinkedIn Post</div>
            <div className="tdesc">Generate a professional update from your recent logs.</div>
          </div>

          <div className="tool-card" onClick={handleGenerateWeekly}>
            <div className="ticon" style={{ background: "var(--teal-bg)", color: "var(--teal)" }}>
              <CalendarRange className="icon" />
            </div>
            <div className="ttitle">Weekly Summary</div>
            <div className="tdesc">Synthesize a week of logs into a comprehensive summary.</div>
          </div>
        </div>
      )}

      {activeGenerator === "linkedin" && (
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div className="ttitle" style={{ margin: 0 }}>LinkedIn Post Generator</div>
            <button className="btn-ghost" onClick={() => { setActiveGenerator(null); setResult(null); setLinkedinPosts(null); }}>Cancel</button>
          </div>
          <div className="field-label">Select Date</div>
          <input 
            type="date" 
            className="textinput mb-4" 
            value={linkedinDate} 
            onChange={e => setLinkedinDate(e.target.value)} 
          />
          <button className="btn btn-primary" onClick={handleGenerateLinkedIn} disabled={isGenerating}>
            {isGenerating ? "Generating..." : "Generate Post"}
          </button>
        </div>
      )}

      {(isGenerating || result || linkedinPosts) && (
        <div className="mt-6">
          {isGenerating ? (
            <div className="result-box">
              <div className="loading-row">
                <div className="spinner"></div>
                Generating...
              </div>
            </div>
          ) : result ? (
            <div className="result-box">{result}</div>
          ) : linkedinPosts ? (
            <div className="flex flex-col gap-6">
              {linkedinPosts.map(post => (
                <div key={post.category} className="card p-6 shadow-sm border border-[color:var(--line)] rounded-[24px]">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-bold text-[14px] text-[color:var(--ink)] bg-[color:var(--paper-2)] px-4 py-1.5 rounded-full border border-[color:var(--line)] uppercase tracking-widest">
                      {post.category} Update
                    </span>
                  </div>
                  <div className="whitespace-pre-wrap text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
                    {post.text}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </>
  )
}
