"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, Button } from "@/components/ui";
import { Plus, Calendar } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function StudentsYearPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [years, setYears] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchYears();
  }, []);

  const fetchYears = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/students", {
        headers: { Authorization: `Bearer ${user?.token}` },
      });

      const students = response.data.students || response.data;
      const extractedYears = Array.from(
        new Set(students.map((s: any) => s.registrationYear)),
      )
        .filter(Boolean)
        .sort()
        .reverse();

      if (extractedYears.length === 0) {
        setYears(["2016", "2017"]);
      } else {
        setYears(extractedYears as string[]);
      }
    } catch (error) {
      console.error("Failed to fetch years:", error);
      setYears(["2016", "2017"]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-muted-foreground animate-pulse">
          Loading registration years...
        </p>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Students Directory
          </h2>
          <p className="text-muted-foreground mt-1">
            Select a registration year to view students
          </p>
        </div>
        <Link href="/admin/students/new">
          <Button size="lg" className="gap-2 shadow-sm">
            <Plus size={18} />
            Register Student
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {years.map((year) => (
          <Card
            key={year}
            className="hover:shadow-md transition-all cursor-pointer border-l-4 border-l-primary group"
            onClick={() => router.push(`/admin/students/year/${year}`)}
          >
            <CardContent className="p-8 flex flex-col items-center justify-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center text-primary">
                <Calendar size={32} />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold">{year} E.C</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  View Students
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
