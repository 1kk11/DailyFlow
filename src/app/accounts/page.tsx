import * as React from "react"
import { User, Mail, BarChart2, Moon, LogOut } from "lucide-react"
import { auth, signOut } from "@/auth"
import { prisma } from "@/lib/db"
import { redirect } from "next/navigation"
import { ThemeToggle } from "@/components/theme-toggle"

export default async function AccountsPage() {
  const session = await auth()
  
  if (!session?.user) {
    redirect("/")
  }

  const totalLogs = await prisma.entry.count({
    where: { userId: session.user.id }
  })

  return (
    <>
      <div className="section-title">Accounts</div>
      
      <div className="card" style={{ padding: "32px", maxWidth: "600px", marginTop: "20px" }}>
        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-[color:var(--line)]">
          {session.user.image ? (
            <img src={session.user.image} alt="Profile" className="w-16 h-16 rounded-full" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-[color:var(--paper-2)] flex items-center justify-center text-[color:var(--ink-faint)]">
              <User size={32} />
            </div>
          )}
          <div>
            <h2 className="text-xl font-bold text-[color:var(--ink)]">{session.user.name || "User Profile"}</h2>
            <p className="text-[color:var(--ink-soft)] text-sm">Manage your account information and preferences.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="mt-1 text-[color:var(--ink-faint)]">
              <Mail size={20} />
            </div>
            <div>
              <div className="text-sm font-semibold text-[color:var(--ink)]">Email Address</div>
              <div className="text-sm text-[color:var(--ink-soft)] mt-1">{session.user.email}</div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="mt-1 text-[color:var(--ink-faint)]">
              <BarChart2 size={20} />
            </div>
            <div>
              <div className="text-sm font-semibold text-[color:var(--ink)]">App Statistics</div>
              <div className="text-sm text-[color:var(--ink-soft)] mt-1">You have created {totalLogs} logs so far. Keep it up!</div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="mt-1 text-[color:var(--ink-faint)]">
                <Moon size={20} />
              </div>
              <div>
                <div className="text-sm font-semibold text-[color:var(--ink)]">Theme Preferences</div>
                <div className="text-sm text-[color:var(--ink-soft)] mt-1">Switch between Light and Dark mode.</div>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[color:var(--line)]">
          <form action={async () => {
            "use server"
            await signOut()
          }}>
            <button 
              type="submit" 
              className="w-full py-3 rounded-xl font-semibold flex justify-center items-center gap-2 transition-transform hover:-translate-y-1 hover:shadow-lg"
              style={{ backgroundColor: "#8B0000", color: "#FFFFFF" }}
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </form>
        </div>
      </div>
    </>
  )
}
