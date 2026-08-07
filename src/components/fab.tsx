"use client"

import * as React from "react"
import { Plus, BookOpen, Briefcase, Rocket, CheckSquare, AlignLeft, X } from "lucide-react"
import { addEntry } from "@/app/actions"

export function FAB() {
  const [open, setOpen] = React.useState(false)
  const [step, setStep] = React.useState<"category" | "type" | "input">("category")
  const [category, setCategory] = React.useState("")
  const [type, setType] = React.useState("")
  const [text, setText] = React.useState("")
  const [isPending, startTransition] = React.useTransition()

  // Prevent scrolling when modal is open
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
  }, [open])

  const handleSave = () => {
    if (category && type && text) {
      startTransition(async () => {
        await addEntry(category, type, text)
      })
    }
    setOpen(false)
    setTimeout(() => {
      setStep("category")
      setCategory("")
      setType("")
      setText("")
    }, 300)
  }

  const handleClose = () => {
    setOpen(false)
    setTimeout(() => {
      setStep("category")
      setCategory("")
      setType("")
      setText("")
    }, 300)
  }

  return (
    <>
      <button className="fab" onClick={() => setOpen(true)}>
        <Plus className="icon" />
      </button>

      {open && (
        <div className="overlay" onClick={handleClose}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-head">
              <div className="sheet-title">
                {step === "category" && "Where to?"}
                {step === "type" && "What to add?"}
                {step === "input" && `Adding ${type}`}
              </div>
              <button className="closebtn" onClick={handleClose}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {step === "category" && (
              <div>
                <div className="choice-card" onClick={() => { setCategory("Learning"); setStep("type"); }}>
                  <div className="choice-icon" style={{ background: "var(--teal-bg)", color: "var(--teal)" }}>
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="ct">
                    <div className="ctitle">Learning</div>
                    <div className="cdesc">Books, courses, skills</div>
                  </div>
                </div>
                
                <div className="choice-card" onClick={() => { setCategory("Internship"); setStep("type"); }}>
                  <div className="choice-icon" style={{ background: "var(--amber-bg)", color: "var(--amber)" }}>
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div className="ct">
                    <div className="ctitle">Internship</div>
                    <div className="cdesc">Work tasks & updates</div>
                  </div>
                </div>
                
                <div className="choice-card" onClick={() => { setCategory("Personal Projects"); setStep("type"); }}>
                  <div className="choice-icon" style={{ background: "var(--indigo-bg)", color: "var(--indigo)" }}>
                    <Rocket className="w-5 h-5" />
                  </div>
                  <div className="ct">
                    <div className="ctitle">Personal Projects</div>
                    <div className="cdesc">Side projects</div>
                  </div>
                </div>
              </div>
            )}

            {step === "type" && (
              <div>
                <div className="choice-card" onClick={() => { setType("To-Do"); setStep("input"); }}>
                  <div className="choice-icon" style={{ background: "#EEF2FB", color: "var(--cobalt)" }}>
                    <CheckSquare className="w-5 h-5" />
                  </div>
                  <div className="ct">
                    <div className="ctitle">To-Do</div>
                    <div className="cdesc">Plan upcoming tasks</div>
                  </div>
                </div>

                <div className="choice-card" onClick={() => { setType("Day Log"); setStep("input"); }}>
                  <div className="choice-icon" style={{ background: "#EEF2FB", color: "var(--cobalt)" }}>
                    <AlignLeft className="w-5 h-5" />
                  </div>
                  <div className="ct">
                    <div className="ctitle">Day Log</div>
                    <div className="cdesc">Record what you accomplished</div>
                  </div>
                </div>

                <div className="btn-row">
                  <button className="btn btn-ghost" onClick={() => setStep("category")}>Back</button>
                </div>
              </div>
            )}

            {step === "input" && (
              <div>
                <div className="field-label">Entry ({category})</div>
                <textarea
                  placeholder={type === "To-Do" ? "E.g. Complete Pandas chapter\nImplement authentication" : "E.g. Today I completed the dashboard UI.\nFixed the authentication bug."}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  autoFocus
                />
                
                <div className="btn-row" style={{ marginTop: 24 }}>
                  <button className="btn" onClick={() => setStep("type")}>Back</button>
                  <button 
                    className="btn btn-primary" 
                    onClick={handleSave}
                    disabled={!text.trim() || isPending}
                  >
                    {isPending ? "Saving..." : `Save ${type}`}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
