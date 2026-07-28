import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'

export type Category = "Learning" | "Internship" | "Personal Projects"
export type EntryType = "To-Do" | "Day Log"

export interface Entry {
  id: string
  category: Category
  type: EntryType
  content: string
  createdAt: number // timestamp
}

interface AppState {
  entries: Entry[]
  addEntry: (category: Category, type: EntryType, content: string) => void
  removeEntry: (id: string) => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      entries: [],
      addEntry: (category, type, content) => set((state) => {
        // Split content by newlines to create multiple entries if needed, 
        // or just store as one block. Let's store as one block for now.
        const newEntry: Entry = {
          id: uuidv4(),
          category,
          type,
          content,
          createdAt: Date.now(),
        }
        return { entries: [newEntry, ...state.entries] }
      }),
      removeEntry: (id) => set((state) => ({
        entries: state.entries.filter((entry) => entry.id !== id)
      }))
    }),
    {
      name: 'dailyflow-storage',
    }
  )
)
