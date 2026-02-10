"use client";

import { useAuth } from "@/context/AuthContext";
import { Button, Input } from "@/components/ui";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  UserCog,
  LogOut,
  Search,
  Bell,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/students", icon: Users, label: "Students" },
    { href: "/admin/classes", icon: BookOpen, label: "Classes" },
    { href: "/admin/coordinators", icon: UserCog, label: "Coordinators" },
    { href: "/admin/reports", icon: FileText, label: "Reports" },
  ];

  /* title mapping based on pathname */
  const getPageTitle = () => {
    if (pathname === "/admin") return "Overview";
    if (pathname.includes("/students")) return "Students";
    if (pathname.includes("/classes")) return "Classes";
    if (pathname.includes("/coordinators")) return "Coordinators";
    if (pathname.includes("/reports")) return "Reports";
    return "Admin Panel";
  };

  if (!mounted) return null;

  const SidebarContent = () => (
    <>
      <div className="p-6 h-20 flex items-center border-b border-sidebar-border/50 gap-3">
        <div className="relative h-8 w-8">
          <img
            src="/Wulude_Yared_logo.png"
            alt="Logo"
            className="object-contain h-full w-full"
          />
        </div>
        <h2 className="text-xl font-bold tracking-tight text-sidebar-primary">
          Admin Panel
        </h2>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md font-medium transition-colors ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-sidebar-border/50">
        <div className="flex items-center gap-3 px-3 py-3 rounded-md bg-white/5">
          <div className="h-8 w-8 rounded-full bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground font-bold text-xs">
            {user?.name?.charAt(0) || "A"}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate text-sidebar-foreground">
              {user?.name}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {user?.role}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full mt-2 justify-start text-red-500 hover:text-red-700 hover:bg-red-50"
          onClick={logout}
        >
          <LogOut size={16} className="mr-2" /> Logout
        </Button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-muted/40 font-sans flex text-foreground">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border hidden md:flex flex-col shadow-xl">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col transition-transform duration-300 md:hidden ease-in-out ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="absolute top-4 right-4 md:hidden">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </Button>
        </div>
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-h-screen flex flex-col w-full transition-all duration-300">
        {/* Header */}
        <header className="h-20 px-4 md:px-8 flex items-center justify-between bg-background border-b border-border sticky top-0 z-10 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={24} />
            </Button>
            <h1 className="text-xl font-semibold text-foreground">
              {getPageTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block w-96">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="pl-9 bg-muted/40 border-none focus-visible:ring-1"
              />
            </div>
            <Button variant="ghost" size="sm" className="relative">
              <Bell size={18} />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></span>
            </Button>
          </div>
        </header>

        <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {children}
        </div>
      </main>
    </div>
  );
}
