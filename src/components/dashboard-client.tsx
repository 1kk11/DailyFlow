"use client"

import * as React from "react"
import { BookOpen, Rocket, Briefcase, CheckSquare, Trash2, Edit3, Flame, Check } from "lucide-react"
import { deleteEntry, toggleEntryCompletion } from "@/app/actions"
import { AdminTimer } from "./admin-timer"

type EntryType = {
  id: string;
  category: string;
  type: string;
  content: string;
  isCompleted: boolean;
  userId: string;
  createdAt: Date;
};

export function DashboardClient({ 
  entries,
  isAdmin,
  timerState
}: { 
  entries: EntryType[];
  isAdmin?: boolean;
  timerState?: { remaining: number; isRunning: boolean; lastStarted: Date | null } | null;
}) {
  // Group entries by category
  const groupedEntries = React.useMemo(() => {
    const groups: Record<string, EntryType[]> = {}
    entries.forEach(entry => {
      if (!groups[entry.category]) groups[entry.category] = []
      groups[entry.category].push(entry)
    })
    return groups
  }, [entries])

  const stats = React.useMemo(() => {
    const totalLogs = entries.length;
    
    // Calculate category breakdown for the last 7 days
    const today = new Date();
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const recentEntries = entries.filter(e => {
      const d = new Date(e.createdAt);
      return d >= sevenDaysAgo && d <= today;
    });

    const catCounts: Record<string, number> = {};
    recentEntries.forEach(e => {
      catCounts[e.category] = (catCounts[e.category] || 0) + 1;
    });

    const totalRecent = recentEntries.length;
    const catPercentages = Object.entries(catCounts).map(([cat, count]) => ({
      cat,
      percent: totalRecent > 0 ? (count / totalRecent) * 100 : 0
    }));

    // Find top category overall
    const overallCatCounts: Record<string, number> = {};
    entries.forEach(e => {
      overallCatCounts[e.category] = (overallCatCounts[e.category] || 0) + 1;
    });
    let topCategory = "-";
    let maxCount = 0;
    Object.entries(overallCatCounts).forEach(([cat, count]) => {
      if (count > maxCount) { maxCount = count; topCategory = cat; }
    });

    // Calculate Streak
    const dates = [...new Set(entries.map(e => {
      const d = new Date(e.createdAt);
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    }))];
    
    dates.sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    
    let streak = 0;
    const checkDate = new Date();
    
    const todayStr = `${checkDate.getFullYear()}-${checkDate.getMonth()}-${checkDate.getDate()}`;
    
    const yesterday = new Date(checkDate);
    yesterday.setDate(yesterday.getDate() - 1);
    const yestStr = `${yesterday.getFullYear()}-${yesterday.getMonth()}-${yesterday.getDate()}`;

    if (dates.includes(todayStr) || dates.includes(yestStr)) {
      let curr = dates.includes(todayStr) ? new Date(checkDate) : new Date(yesterday);
      
      while (true) {
        const str = `${curr.getFullYear()}-${curr.getMonth()}-${curr.getDate()}`;
        if (dates.includes(str)) {
          streak++;
          curr.setDate(curr.getDate() - 1);
        } else {
          break;
        }
      }
    }

    return { totalLogs, catPercentages, totalRecent, topCategory, streak, startDate: sevenDaysAgo, endDate: today };
  }, [entries]);

  const today = new Date();
  const dayName = today.toLocaleDateString("en-US", { weekday: "short" });
  const dayNum = today.getDate();
  const monthYear = today.toLocaleDateString("en-US", { month: "long", year: "numeric" });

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

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteEntry(id);
  }

  const handleToggle = async (id: string, currentState: boolean, e: React.MouseEvent) => {
    e.stopPropagation();
    await toggleEntryCompletion(id, !currentState);
  }

  let currentPercentage = 0;
  const gradientStops = stats.catPercentages.map(({ cat, percent }) => {
    const color = getCatColor(cat).color;
    const stop = `${color} ${currentPercentage}% ${currentPercentage + percent}%`;
    currentPercentage += percent;
    return stop;
  }).join(", ");

  const conicStyle = stats.totalRecent > 0 
    ? { background: `conic-gradient(${gradientStops})` }
    : { background: `var(--line)` };

  return (
    <>
      <div className="topbar">
        <div>
          <div className="eyebrow">{dayName}</div>
          <div className="bignum">{dayNum}</div>
          <div className="submonth">{monthYear}</div>
        </div>
        {isAdmin && timerState && (
          <div className="ml-auto">
            <AdminTimer 
              initialRemaining={timerState.remaining} 
              initialIsRunning={timerState.isRunning} 
              lastStarted={timerState.lastStarted} 
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Left: Donut Chart */}
        <div className="bg-[color:var(--card)] border border-[color:var(--line)] rounded-[24px] p-6 shadow-sm flex flex-col items-center">
          <div className="text-[15px] font-bold text-[color:var(--ink)] mb-6 self-start tracking-tight">Weekly Breakdown</div>
          
          <div className="relative w-40 h-40 rounded-full flex items-center justify-center mb-6" style={conicStyle}>
            <div className="w-28 h-28 bg-[color:var(--card)] rounded-full flex flex-col items-center justify-center shadow-inner">
              <span className="text-2xl font-bold text-[color:var(--ink)]">{stats.totalRecent}</span>
              <span className="text-[10px] text-[color:var(--ink-faint)] uppercase font-bold tracking-wider">Logs</span>
            </div>
          </div>
          
          <div className="text-sm font-semibold text-[color:var(--ink-soft)]">
            {stats.startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {stats.endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </div>

          {stats.totalRecent > 0 ? (
            <div className="flex flex-wrap justify-center gap-4 mt-6 w-full">
              {stats.catPercentages.map(({ cat, percent }) => (
                <div key={cat} className="flex items-center gap-2 text-xs font-semibold text-[color:var(--ink)]">
                  <span className="w-3 h-3 rounded-full" style={{ background: getCatColor(cat).color }}></span>
                  {cat} {Math.round(percent)}%
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 text-sm text-[color:var(--ink-faint)]">No activity this week</div>
          )}
        </div>

        {/* Right: Quick Stats */}
        <div className="flex flex-col gap-4">
          <div className="bg-[color:var(--card)] border border-[color:var(--line)] rounded-[24px] p-6 shadow-sm flex-1 flex flex-col justify-center relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 text-[color:var(--paper-2)] transition-colors opacity-50">
               <Flame size={120} />
            </div>
            <div className="text-[14px] font-bold text-[color:var(--ink-faint)] mb-2 tracking-wide uppercase relative z-10">Current Streak</div>
            <div className="text-5xl font-extrabold text-[color:var(--ink)] tracking-tight relative z-10">{stats.streak} <span className="text-xl text-[color:var(--ink-soft)] font-semibold tracking-normal">days</span></div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 flex-1">
            <div className="bg-[color:var(--card)] border border-[color:var(--line)] rounded-[20px] p-5 shadow-sm flex flex-col justify-center">
              <div className="text-[11px] font-bold text-[color:var(--ink-faint)] mb-1 tracking-wide uppercase">Total Logs</div>
              <div className="text-2xl font-bold text-[color:var(--ink)]">{stats.totalLogs}</div>
            </div>
            <div className="bg-[color:var(--card)] border border-[color:var(--line)] rounded-[20px] p-5 shadow-sm flex flex-col justify-center">
              <div className="text-[11px] font-bold text-[color:var(--ink-faint)] mb-1 tracking-wide uppercase">Top Category</div>
              <div className="text-[17px] font-bold text-[color:var(--ink)] truncate" title={stats.topCategory}>{stats.topCategory}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-title tracking-widest text-[var(--ink-faint)] font-bold text-xs mb-6 mt-10">Timeline</div>
      
      {entries.length === 0 ? (
        <div className="empty flex flex-col items-center justify-center p-12 bg-[color:var(--card)] rounded-[24px] border border-[color:var(--line)] shadow-sm">
          <div className="w-16 h-16 bg-[color:var(--paper-2)] rounded-full flex items-center justify-center mb-4 text-[color:var(--ink-soft)]">
            <CheckSquare size={24} />
          </div>
          <span className="text-[color:var(--ink-faint)] font-medium text-sm">No entries yet. Tap the + button to add your first log.</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-20">
          {Object.entries(groupedEntries).map(([category, catEntries]) => {
            const { bg, color } = getCatColor(category);
            return (
              <div 
                key={category} 
                className="group relative bg-[color:var(--card)] border border-[color:var(--line)] rounded-[24px] p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-400 ease-out flex flex-col h-full"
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
