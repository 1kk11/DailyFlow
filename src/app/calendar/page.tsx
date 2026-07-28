"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CalendarView() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-in-out">
      <header>
        <h1 className="text-4xl font-bold tracking-tight">Calendar</h1>
        <p className="text-muted-foreground mt-2 text-lg">View your past logs and upcoming tasks.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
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
        </div>
        
        <div className="md:col-span-2 space-y-6">
          <Card className="bg-card/50 backdrop-blur-xl border-border/50">
            <CardHeader>
              <CardTitle>{date ? date.toDateString() : "Select a date"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Select a date to view entries.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
