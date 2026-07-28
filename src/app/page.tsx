"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, BookOpen, Rocket, Briefcase, Trash2, CheckSquare, AlignLeft } from "lucide-react"
import { useStore, Category, EntryType, Entry } from "@/lib/store"
import { Button } from "@/components/ui/button"

function CategoryIcon({ category, className }: { category: Category; className?: string }) {
  if (category === "Learning") return <BookOpen className={`text-blue-500 ${className}`} />
  if (category === "Internship") return <Briefcase className={`text-orange-500 ${className}`} />
  return <Rocket className={`text-purple-500 ${className}`} />
}

function TypeIcon({ type, className }: { type: EntryType; className?: string }) {
  if (type === "To-Do") return <CheckSquare className={`text-green-500 ${className}`} />
  return <AlignLeft className={`text-blue-500 ${className}`} />
}

export default function Home() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const { entries, removeEntry } = useStore()

  // Group entries by category for "Today" (ignoring date filtering for now)
  const groupedEntries = React.useMemo(() => {
    const groups: Record<string, Entry[]> = {}
    entries.forEach(entry => {
      if (!groups[entry.category]) groups[entry.category] = []
      groups[entry.category].push(entry)
    })
    return groups
  }, [entries])

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-in-out">
      
      <header>
        <h1 className="text-4xl font-bold tracking-tight">Today&apos;s Summary</h1>
        <p className="text-muted-foreground mt-2 text-lg">Here is what you have logged.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column: Recent Activity */}
        <div className="md:col-span-2 space-y-6">
          <Card className="bg-card/50 backdrop-blur-xl border-border/50">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your logs and tasks from the store.</CardDescription>
            </CardHeader>
            <CardContent>
              {entries.length === 0 ? (
                <div className="text-center p-8 text-muted-foreground border-2 border-dashed border-border rounded-lg">
                  <p>No entries yet. Click the + button to add one.</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {Object.entries(groupedEntries).map(([category, catEntries]) => (
                    <div key={category} className="space-y-4">
                      <h3 className="font-semibold flex items-center gap-2 text-sm text-muted-foreground">
                        <CategoryIcon category={category as Category} className="w-4 h-4" />
                        {category}
                      </h3>
                      <div className="pl-6 space-y-3 border-l-2 border-border ml-2">
                        {catEntries.map(entry => (
                          <div key={entry.id} className="relative group flex items-start justify-between">
                            <div className="absolute -left-[31px] bg-background p-1">
                              <TypeIcon type={entry.type} className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-sm font-medium whitespace-pre-wrap">{entry.content}</p>
                              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-2">
                                {new Date(entry.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                <span className="opacity-50">•</span>
                                {entry.type}
                              </p>
                            </div>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-destructive"
                              onClick={() => removeEntry(entry.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Calendar & Stats */}
        <div className="space-y-6">
          <Card className="bg-card/50 backdrop-blur-xl border-border/50">
            <CardContent className="p-4 flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
              />
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                Streak
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">5 Days</div>
              <p className="text-sm text-muted-foreground mt-1">You&apos;re on a roll! Keep logging your progress.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
