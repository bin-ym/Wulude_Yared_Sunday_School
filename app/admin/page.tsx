"use client";

import { useAuth } from "@/context/AuthContext";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
} from "@/components/ui";
import { Users, BookOpen, FileText, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminDashboard() {
  return (
    <div className="p-8 space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase">
              Total Students
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground mt-1">
              +20% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase">
              Attendance Today
            </CardTitle>
            <div className="h-4 w-4 text-green-500 font-bold">%</div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground mt-1">
              +2% from last Sunday
            </p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase">
              Active Classes
            </CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground mt-1">
              All sessions running
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/admin/students/new">
          <Button
            className="h-24 w-full flex flex-col gap-2 border-dashed border-2 bg-transparent hover:bg-muted/50 text-muted-foreground border-border hover:border-primary/50"
            variant="outline"
          >
            <Plus size={24} />
            <span>Register Student</span>
          </Button>
        </Link>
        <Link href="/admin/classes/new">
          <Button
            className="h-24 w-full flex flex-col gap-2 border-dashed border-2 bg-transparent hover:bg-muted/50 text-muted-foreground border-border hover:border-primary/50"
            variant="outline"
          >
            <Plus size={24} />
            <span>Create Class</span>
          </Button>
        </Link>
        <Link href="/admin/coordinators/new">
          <Button
            className="h-24 w-full flex flex-col gap-2 border-dashed border-2 bg-transparent hover:bg-muted/50 text-muted-foreground border-border hover:border-primary/50"
            variant="outline"
          >
            <Plus size={24} />
            <span>Add Coordinator</span>
          </Button>
        </Link>
        <Link href="/admin/reports">
          <Button
            className="h-24 w-full flex flex-col gap-2 border-dashed border-2 bg-transparent hover:bg-muted/50 text-muted-foreground border-border hover:border-primary/50"
            variant="outline"
          >
            <FileText size={24} />
            <span>View Reports</span>
          </Button>
        </Link>
      </div>

      {/* Recent Activity */}
      <Card className="col-span-4">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground">
            No recent activity recorded.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
