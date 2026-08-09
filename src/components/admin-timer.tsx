"use client"

import * as React from "react"
import { Play, Pause, RotateCcw } from "lucide-react"
import { updateAdminTimer } from "@/app/actions"

interface AdminTimerProps {
  initialRemaining: number; // in seconds
  initialIsRunning: boolean;
  lastStarted: Date | null;
}

export function AdminTimer({ initialRemaining, initialIsRunning, lastStarted }: AdminTimerProps) {
  const [remaining, setRemaining] = React.useState(initialRemaining);
  const [isRunning, setIsRunning] = React.useState(initialIsRunning);
  const intervalRef = React.useRef<NodeJS.Timeout | null>(null);
  const lastTickRef = React.useRef<number>(Date.now());

  // Calculate actual remaining time if it was running on server
  React.useEffect(() => {
    if (initialIsRunning && lastStarted) {
      const elapsed = Math.floor((Date.now() - new Date(lastStarted).getTime()) / 1000);
      setRemaining(Math.max(0, initialRemaining - elapsed));
    }
  }, [initialIsRunning, initialRemaining, lastStarted]);

  React.useEffect(() => {
    if (isRunning) {
      lastTickRef.current = Date.now();
      intervalRef.current = setInterval(() => {
        const now = Date.now();
        const elapsed = Math.floor((now - lastTickRef.current) / 1000);
        
        if (elapsed > 0) {
          setRemaining((prev) => {
            const next = Math.max(0, prev - elapsed);
            if (next === 0) {
              setIsRunning(false);
              updateAdminTimer('pause', 0).catch(console.error); // Sync to server if it ends
              if (intervalRef.current) clearInterval(intervalRef.current);
            }
            return next;
          });
          lastTickRef.current = now;
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStart = async () => {
    if (remaining <= 0) return;
    setIsRunning(true);
    lastTickRef.current = Date.now();
    try {
      await updateAdminTimer('start', remaining);
    } catch (e) {
      console.error(e);
      // Fallback on error could be added
    }
  };

  const handlePause = async () => {
    setIsRunning(false);
    try {
      await updateAdminTimer('pause', remaining);
    } catch (e) {
      console.error(e);
    }
  };

  const handleReset = async () => {
    setIsRunning(false);
    setRemaining(36000000);
    try {
      await updateAdminTimer('reset');
    } catch (e) {
      console.error(e);
    }
  };

  // Format time: hr : min : sec
  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  const paddedHours = hours.toString().padStart(2, '0');
  const paddedMinutes = minutes.toString().padStart(2, '0');
  const paddedSeconds = seconds.toString().padStart(2, '0');

  return (
    <div className="bg-[color:var(--card)] border border-[color:var(--line)] rounded-[20px] p-4 shadow-sm flex flex-col items-center justify-center min-w-[200px]">
      <div className="text-[10px] font-bold text-[color:var(--ink-faint)] tracking-wider uppercase mb-1">Mastery Tracker</div>
      <div className="text-2xl font-extrabold text-[color:var(--ink)] tracking-tight font-mono">
        {paddedHours}<span className="text-[color:var(--ink-soft)] mx-1">:</span>
        {paddedMinutes}<span className="text-[color:var(--ink-soft)] mx-1">:</span>
        {paddedSeconds}
      </div>
      <div className="flex items-center gap-2 mt-3">
        {!isRunning ? (
          <button 
            onClick={handleStart}
            className="w-8 h-8 rounded-full bg-[color:var(--indigo)] text-white flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50"
            disabled={remaining <= 0}
            title="Start Timer"
          >
            <Play size={14} className="ml-0.5" />
          </button>
        ) : (
          <button 
            onClick={handlePause}
            className="w-8 h-8 rounded-full bg-[color:var(--amber)] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
            title="Pause Timer"
          >
            <Pause size={14} />
          </button>
        )}
        <button 
          onClick={handleReset}
          className="w-8 h-8 rounded-full bg-[color:var(--paper-2)] text-[color:var(--ink-soft)] flex items-center justify-center hover:bg-[color:var(--line)] transition-colors"
          title="Reset Timer"
        >
          <RotateCcw size={14} />
        </button>
      </div>
    </div>
  )
}
