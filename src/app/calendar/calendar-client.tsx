"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, BookOpen, Briefcase, Rocket, CheckSquare, Trash2, Check } from "lucide-react"
import { deleteEntry, toggleEntryCompletion } from "@/app/actions"

type EntryType = {
  id: string;
  category: string;
  type: string;
  content: string;
  isCompleted: boolean;
  userId: string;
  createdAt: Date;
};

const getCatColor = (cat: string) => {
  if (cat === "Learning") return { bg: "var(--teal-bg)", color: "var(--teal)" };
  if (cat === "Internship") return { bg: "var(--amber-bg)", color: "var(--amber)" };
  return { bg: "var(--indigo-bg)", color: "var(--indigo)" };
};

const getCatIcon = (cat: string) => {
  if (cat === "Learning") return <BookOpen className="icon" />;
  if (cat === "Internship") return <Briefcase className="icon" />;
  return <Rocket className="icon" />;
}

export default function CalendarClient({ entries }: { entries: EntryType[] }) {
  const [currentDate, setCurrentDate] = React.useState<Date>(new Date()) // Month view
  const [selectedDate, setSelectedDate] = React.useState<Date>(new Date()) // Selected day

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

      const isSelected = 
        year === selectedDate.getFullYear() && 
        month === selectedDate.getMonth() && 
        i === selectedDate.getDate();
        
      days.push(
        <div 
          key={i} 
          className={`cal-cell cursor-pointer transition-all ${isToday ? 'today' : ''} ${isSelected && !isToday ? 'bg-[color:var(--paper-2)] border border-[color:var(--ink)]' : ''}`}
          onClick={() => setSelectedDate(new Date(year, month, i))}
          style={isSelected ? { borderColor: 'var(--ink)' } : {}}
        >
          {i}
        </div>
      )
    }
    return days
  }

  const monthYearLabel = currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const selectedDateLabel = `${selectedDate.toLocaleDateString("en-US", { month: "long" })} ${selectedDate.getDate()}`;

  // Filter entries by selected date
  const selectedDateEntries = entries.filter(entry => {
    const d = new Date(entry.createdAt);
    return d.getFullYear() === selectedDate.getFullYear() && 
           d.getMonth() === selectedDate.getMonth() && 
           d.getDate() === selectedDate.getDate();
  });

  const groupedEntries = React.useMemo(() => {
    const groups: Record<string, EntryType[]> = {}
    selectedDateEntries.forEach(entry => {
      if (!groups[entry.category]) groups[entry.category] = []
      groups[entry.category].push(entry)
    })
    return groups
  }, [selectedDateEntries])

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteEntry(id);
  }

  const handleToggle = async (id: string, currentState: boolean, e: React.MouseEvent) => {
    e.stopPropagation();
    await toggleEntryCompletion(id, !currentState);
  }

  return (
    <>
      <div className="section-title">Calendar</div>
      
      <div className="card cal-card mb-8">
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
      
      <div className="section-title mt-8 mb-4">Entries for {selectedDateLabel}</div>
      
      {selectedDateEntries.length === 0 ? (
        <div className="card">
          <div className="empty">No entries on this date.</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-20">
          {Object.entries(groupedEntries).map(([category, catEntries]) => {
            const { bg, color } = getCatColor(category);
            return (
              <div 
                key={category} 
                className="group relative bg-[color:var(--card)] border border-[color:var(--line)] rounded-[24px] p-6 shadow-sm flex flex-col h-full"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-[12px] flex items-center justify-center shadow-sm" style={{ background: bg, color: color }}>
                    {getCatIcon(category)}
                  </div>
                  <span className="font-bold text-[17px] text-[color:var(--ink)] tracking-tight">{category}</span>
                </div>
                
                <div className="flex flex-col gap-3 flex-grow">
                  {catEntries.map(entry => (
                    <div 
                      key={entry.id} 
                      className="group/item flex items-start justify-between rounded-[16px] p-3 -mx-3 hover:bg-[color:var(--paper-2)] transition-colors duration-300"
                    >
                      <div className="flex-1 mt-0.5">
                        {entry.type === "To-Do" ? (
                          <div className="flex items-start gap-3 cursor-pointer group/todo" onClick={(e) => handleToggle(entry.id, entry.isCompleted, e)}>
                            <div className={`w-5 h-5 rounded-[6px] border-[1.5px] mt-0.5 flex-shrink-0 transition-colors flex items-center justify-center ${entry.isCompleted ? 'bg-[color:var(--teal)] border-[color:var(--teal)]' : 'border-[color:var(--line-strong)] group-hover/todo:border-[color:var(--ink-soft)]'}`}>
                              {entry.isCompleted && <Check size={14} color="#fff" strokeWidth={3} />}
                            </div>
                            <span className={`text-[15px] font-medium leading-snug transition-colors ${entry.isCompleted ? 'text-[color:var(--ink-faint)] line-through' : 'text-[color:var(--ink)]'}`}>{entry.content}</span>
                          </div>
                        ) : (
                          <div className="text-[14px] text-[color:var(--ink-soft)] leading-relaxed font-medium pl-2 border-l-2 border-[color:var(--line)] group-hover/item:border-[color:var(--line-strong)] transition-colors">{entry.content}</div>
                        )}
                      </div>
                      
                      <button 
                        onClick={(e) => handleDelete(entry.id, e)}
                        className="opacity-0 group-hover/item:opacity-100 text-[color:var(--ink-faint)] hover:text-red-500 hover:bg-red-50 transition-all duration-300 p-2 rounded-full -mt-1 -mr-1 dark:hover:bg-red-950/30"
                        title="Delete entry"
                      >
                        <Trash2 size={16} strokeWidth={2.5} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  )
}
