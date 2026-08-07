import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { redirect } from "next/navigation"
import { approveUser, rejectUser } from "./actions"

export default async function AdminDashboard() {
  const session = await auth()

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/")
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' }
  })

  const pendingUsers = users.filter(u => !u.isApproved && u.role !== "ADMIN")
  const approvedUsers = users.filter(u => u.isApproved || u.role === "ADMIN")

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-zinc-900">Admin Dashboard</h1>

      <div className="mb-12">
        <h2 className="text-xl font-semibold mb-4 text-zinc-800 border-b pb-2">Pending Approval ({pendingUsers.length})</h2>
        {pendingUsers.length === 0 ? (
          <p className="text-zinc-500">No pending users.</p>
        ) : (
          <div className="bg-white shadow-sm rounded-lg border border-zinc-200 overflow-hidden">
            <ul className="divide-y divide-zinc-200">
              {pendingUsers.map(user => (
                <li key={user.id} className="p-4 flex items-center justify-between hover:bg-zinc-50">
                  <div>
                    <p className="font-medium text-zinc-900">{user.name || "Unknown User"}</p>
                    <p className="text-sm text-zinc-500">{user.email}</p>
                    <p className="text-xs text-zinc-400 mt-1">Joined: {user.createdAt.toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <form action={async () => {
                      "use server"
                      await approveUser(user.id)
                    }}>
                      <button className="px-3 py-1.5 bg-zinc-900 text-white rounded-md text-sm font-medium hover:bg-zinc-800 transition-colors">
                        Approve
                      </button>
                    </form>
                    <form action={async () => {
                      "use server"
                      await rejectUser(user.id)
                    }}>
                      <button className="px-3 py-1.5 bg-red-100 text-red-700 rounded-md text-sm font-medium hover:bg-red-200 transition-colors">
                        Reject
                      </button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4 text-zinc-800 border-b pb-2">Active Users ({approvedUsers.length})</h2>
        <div className="bg-white shadow-sm rounded-lg border border-zinc-200 overflow-hidden">
          <ul className="divide-y divide-zinc-200">
            {approvedUsers.map(user => (
              <li key={user.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-zinc-900">
                    {user.name || "Unknown User"} 
                    {user.role === "ADMIN" && <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800">Admin</span>}
                  </p>
                  <p className="text-sm text-zinc-500">{user.email}</p>
                </div>
                <div className="text-sm text-zinc-500">
                  Joined: {user.createdAt.toLocaleDateString()}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
