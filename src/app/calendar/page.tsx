"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function CalendarView() {
  const [currentDate, setCurrentDate] = React.useState<Date>(new Date())

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  }

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  }

  const handlePrevMonth = () => {
    setCurrentDate(prev => {
      const d = new Date(prev);
      d.setMonth(d.getMonth() - 1);
      return d;
    });
  }

  const handleNextMonth = () => {
    setCurrentDate(prev => {
      const d = new Date(prev);
      d.setMonth(d.getMonth() + 1);
      return d;
    });
  }

  const renderGrid = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    
    const today = new Date();
    
    const days = []
    
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="cal-cell empty"></div>)
    }
    
    for(let i = 1; i <= daysInMonth; i++) {
      const isToday = 
        year === today.getFullYear() && 
        month === today.getMonth() && 
        i === today.getDate();
        
      days.push(
        <div key={i} className={`cal-cell ${isToday ? 'today' : ''}`}>
          {i}
        </div>
      )
    }
    return days
  }

  const monthYearLabel = currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const today = new Date();
  const selectedDateLabel = currentDate.getMonth() === today.getMonth() && currentDate.getFullYear() === today.getFullYear() 
    ? `${currentDate.toLocaleDateString("en-US", { month: "long" })} ${today.getDate()}`
    : `${currentDate.toLocaleDateString("en-US", { month: "long" })} 1`;

  return (
    <>
      <div className="section-title">Calendar</div>
      
      <div className="card cal-card">
        <div className="cal-head">
          <button onClick={handlePrevMonth} className="iconbtn" style={{ width: 32, height: 32 }}><ChevronLeft className="icon" /></button>
          <div className="cal-monthlabel">{monthYearLabel}</div>
          <button onClick={handleNextMonth} className="iconbtn" style={{ width: 32, height: 32 }}><ChevronRight className="icon" /></button>
        </div>
        
        <div className="cal-grid">
          <div className="cal-dow">Su</div>
          <div className="cal-dow">Mo</div>
          <div className="cal-dow">Tu</div>
          <div className="cal-dow">We</div>
          <div className="cal-dow">Th</div>
          <div className="cal-dow">Fr</div>
          <div className="cal-dow">Sa</div>
          
          {renderGrid()}
        </div>
      </div>
      
      <div className="section-title mt-8">Entries for {selectedDateLabel}</div>
      <div className="card">
        <div className="empty">No entries on this date.</div>
      </div>
    </>
  )
}

