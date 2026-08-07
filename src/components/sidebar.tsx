"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Calendar, Sparkles, User } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Calendar", href: "/calendar", icon: Calendar },
  { name: "AI Tools", href: "/ai-tools", icon: Sparkles },
  { name: "Accounts", href: "/accounts", icon: User },
];

export function Sidebar({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <nav className="mainnav">
      <div className="brand" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
        <img src="/logo.png" alt="Kaivu Logo" style={{ width: '90px', objectFit: 'contain' }} />
        <span style={{ fontSize: '10.5px', fontWeight: 500, color: 'var(--ink-faint)', lineHeight: '1.3', letterSpacing: '0' }}>
          Capturing today so tomorrow becomes easier
        </span>
      </div>
      
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        
        return (
          <Link
            key={item.name}
            href={item.href}
            className={`navitem ${isActive ? "active" : ""}`}
          >
            <Icon className="icon" />
            <span>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
