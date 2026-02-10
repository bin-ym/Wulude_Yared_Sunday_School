"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { DataTable } from "@/components/DataTable";
import { Button, Input } from "@/components/ui";
import {
  Plus,
  Edit,
  Trash2,
  CreditCard,
  ArrowLeft,
  Filter,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";

interface Student {
  _id: string;
  firstName: string;
  fatherName: string;
  grandFatherName: string;
  sex: string;
  class: string;
  sundaySchoolClass?: { name: string };
  studentId: string;
  registrationYear: string;
}

export default function StudentsListByYearPage() {
  const { user } = useAuth();
  const router = useRouter();
  const params = useParams();
  const year = params.year as string;

  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [classFilter, setClassFilter] = useState("");
  const [sexFilter, setSexFilter] = useState("");

  useEffect(() => {
    fetchStudents();
  }, [year]);

  useEffect(() => {
    applyFilters();
  }, [students, classFilter, sexFilter]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/students", {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      // Filter by year on client side for now (or backend query)
      const allStudents = response.data.students || response.data;
      const yearStudents = allStudents.filter(
        (s: Student) => s.registrationYear === year,
      );
      setStudents(yearStudents);
      setFilteredStudents(yearStudents);
    } catch (error) {
      console.error("Failed to fetch students:", error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let result = [...students];
    if (sexFilter) {
      result = result.filter((s) => s.sex === sexFilter);
    }
    if (classFilter) {
      result = result.filter((s) => s.sundaySchoolClass?.name === classFilter);
    }
    setFilteredStudents(result);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this student?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      fetchStudents();
    } catch (error) {
      console.error("Failed to delete student:", error);
    }
  };

  const columns = [
    { key: "studentId", label: "ID" },
    {
      key: "fullName",
      label: "Full Name",
      render: (s: Student) =>
        `${s.firstName} ${s.fatherName} ${s.grandFatherName}`,
    },
    { key: "sex", label: "Sex" },
    {
      key: "class",
      label: "Class",
      render: (s: Student) => s.sundaySchoolClass?.name || "Unassigned",
    },
  ];

  // Derive unique classes for filter dropdown
  const uniqueClasses = Array.from(
    new Set(students.map((s) => s.sundaySchoolClass?.name).filter(Boolean)),
  );

  if (loading) {
    return <div className="p-8">Loading students for {year}...</div>;
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/students">
          <Button variant="ghost" size="sm">
            <ArrowLeft size={18} />
          </Button>
        </Link>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Students - {year} E.C
          </h2>
          <p className="text-muted-foreground mt-1">
            {filteredStudents.length} students registered
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 bg-muted/30 p-4 rounded-lg border border-border">
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-muted-foreground" />
          <span className="text-sm font-medium">Filters:</span>
        </div>

        <select
          className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          value={sexFilter}
          onChange={(e) => setSexFilter(e.target.value)}
        >
          <option value="">All Sexes</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <select
          className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
        >
          <option value="">All Classes</option>
          {uniqueClasses.map((cls: any) => (
            <option key={cls} value={cls}>
              {cls}
            </option>
          ))}
        </select>

        {(sexFilter || classFilter) && (
          <Button
            variant="ghost"
            onClick={() => {
              setSexFilter("");
              setClassFilter("");
            }}
            className="text-xs"
          >
            Clear Filters
          </Button>
        )}
      </div>

      <DataTable
        data={filteredStudents}
        columns={columns}
        searchPlaceholder="Search by name or ID..."
        onRowClick={(student) => router.push(`/admin/students/${student._id}`)}
        actions={(student) => (
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => router.push(`/admin/students/${student._id}`)}
            >
              Detail
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                /* TODO: Generate ID */
              }}
            >
              <CreditCard size={16} />
            </Button>
          </div>
        )}
      />
    </div>
  );
}
