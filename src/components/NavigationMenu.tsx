"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function NavigationMenu() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Dashboard", icon: "🏠" },
    { href: "/tools", label: "Tool Generator", icon: "🛠️" },
    { href: "/analyzer", label: "Device Analyzer", icon: "🔬" },
    { href: "/payloads", label: "Payloads", icon: "⚡" },
    { href: "/research", label: "Research", icon: "🔍" },
  ];

  return (
    <nav className="border-b border-slate-800 bg-slate-950/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="text-2xl">🔥</div>
            <div className="font-bold text-white text-lg">
              IMEI Research Platform
            </div>
            <div className="bg-red-600/20 text-red-400 px-2 py-1 rounded text-xs font-bold">
              LIVE
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Button
                key={item.href}
                asChild
                variant={pathname === item.href ? "secondary" : "ghost"}
                size="sm"
                className={cn(
                  "text-slate-300 hover:text-white transition-colors",
                  pathname === item.href && "bg-slate-800 text-white"
                )}
              >
                <Link href={item.href} className="flex items-center space-x-2">
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </Button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              <Link href="/documentation">
                📖 Docs
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              <a
                href="https://github.com/Geurinjustin63/Android-IMEI-Changer"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2"
              >
                <span>🔗</span>
                <span>Source</span>
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <MobileMenu navItems={navItems} currentPath={pathname} />
          </div>
        </div>
      </div>
    </nav>
  );
}

function MobileMenu({ navItems, currentPath }: { navItems: any[]; currentPath: string }) {
  return (
    <div className="relative group">
      <Button
        variant="ghost"
        size="sm"
        className="text-slate-300 hover:text-white"
      >
        <span className="text-xl">☰</span>
      </Button>
      
      <div className="absolute right-0 top-full mt-2 w-56 bg-slate-900 border border-slate-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
        <div className="p-2 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded text-sm transition-colors",
                currentPath === item.href
                  ? "bg-slate-800 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
          <div className="border-t border-slate-700 my-2"></div>
          <Link
            href="/documentation"
            className="flex items-center space-x-3 px-3 py-2 rounded text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <span>📖</span>
            <span>Documentation</span>
          </Link>
          <a
            href="https://github.com/Geurinjustin63/Android-IMEI-Changer"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-3 px-3 py-2 rounded text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <span>🔗</span>
            <span>Source Code</span>
          </a>
        </div>
      </div>
    </div>
  );
}