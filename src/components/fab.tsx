"use client"

import * as React from "react"
import { Plus, BookOpen, Briefcase, Rocket, CheckSquare, AlignLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Card } from "@/components/ui/card"
import { useStore } from "@/lib/store"

export function FAB() {
  const [open, setOpen] = React.useState(false)
  const [step, setStep] = React.useState<"category" | "type" | "input">("category")
  const [category, setCategory] = React.useState("")
  const [type, setType] = React.useState("")
  const [text, setText] = React.useState("")

  const { addEntry } = useStore()

  const handleSave = () => {
    if (category && type && text) {
      addEntry(category as any, type as any, text)
    }
    setOpen(false)
    setTimeout(() => {
      setStep("category")
      setCategory("")
      setType("")
      setText("")
    }, 300)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div className="fixed bottom-8 right-8 z-50">
          <Button size="icon" className="h-14 w-14 rounded-full shadow-xl hover:shadow-primary/25 transition-all hover:-translate-y-1" aria-label="Add entry">
            <Plus className="h-6 w-6" />
          </Button>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {step === "category" && "Where do you want to save?"}
            {step === "type" && "What do you want to add?"}
            {step === "input" && `Add ${type} to ${category}`}
          </DialogTitle>
          <DialogDescription>
            {step === "input" ? "Paste or type your entries below." : "Select an option to continue."}
          </DialogDescription>
        </DialogHeader>

        {step === "category" && (
          <div className="grid gap-4 py-4">
            <Card className="p-4 hover:bg-accent cursor-pointer transition-colors flex items-center gap-3" onClick={() => { setCategory("Learning"); setStep("type"); }}>
              <BookOpen className="w-5 h-5 text-blue-500" />
              <div className="font-medium">Learning</div>
            </Card>
            <Card className="p-4 hover:bg-accent cursor-pointer transition-colors flex items-center gap-3" onClick={() => { setCategory("Internship"); setStep("type"); }}>
              <Briefcase className="w-5 h-5 text-orange-500" />
              <div className="font-medium">Internship</div>
            </Card>
            <Card className="p-4 hover:bg-accent cursor-pointer transition-colors flex items-center gap-3" onClick={() => { setCategory("Personal Projects"); setStep("type"); }}>
              <Rocket className="w-5 h-5 text-purple-500" />
              <div className="font-medium">Personal Projects</div>
            </Card>
          </div>
        )}

        {step === "type" && (
          <div className="grid gap-4 py-4">
            <Card className="p-4 hover:bg-accent cursor-pointer transition-colors flex items-center gap-3" onClick={() => { setType("To-Do"); setStep("input"); }}>
              <CheckSquare className="w-5 h-5 text-green-500" />
              <div>
                <div className="font-medium">To-Do</div>
                <div className="text-xs text-muted-foreground mt-1">Plan your upcoming tasks</div>
              </div>
            </Card>
            <Card className="p-4 hover:bg-accent cursor-pointer transition-colors flex items-center gap-3" onClick={() => { setType("Day Log"); setStep("input"); }}>
              <AlignLeft className="w-5 h-5 text-blue-500" />
              <div>
                <div className="font-medium">Day Log</div>
                <div className="text-xs text-muted-foreground mt-1">Record what you actually accomplished</div>
              </div>
            </Card>
            <Button variant="ghost" onClick={() => setStep("category")}>Back</Button>
          </div>
        )}

        {step === "input" && (
          <div className="grid gap-4 py-4">
            <textarea
              className="w-full h-40 p-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              placeholder={type === "To-Do" ? "E.g. Complete Pandas chapter\nImplement authentication" : "E.g. Today I completed the dashboard UI.\nFixed the authentication bug."}
              value={text}
              onChange={(e) => setText(e.target.value)}
              autoFocus
            />
            <div className="flex justify-end gap-2 mt-2">
              <Button variant="ghost" onClick={() => setStep("type")}>Back</Button>
              <Button onClick={handleSave}>Save {type}</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
