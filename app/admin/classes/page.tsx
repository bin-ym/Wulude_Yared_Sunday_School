"use client";

import { useState } from "react";
import { Card, CardContent, Button } from "@/components/ui";
import { DataTable } from "@/components/DataTable";
import {
  Baby,
  GraduationCap,
  ArrowLeft,
  Plus,
  Trash2,
  Edit,
} from "lucide-react";
import Link from "next/link";

// Static Data as requested
const CHILDREN_CLASSES = [
  { _id: "c1", name: "Kindergarten", category: "Children" },
  { _id: "c2", name: "Grade 1", category: "Children" },
  { _id: "c3", name: "Grade 2", category: "Children" },
  { _id: "c4", name: "Grade 3", category: "Children" },
  { _id: "c5", name: "Grade 4", category: "Children" },
  { _id: "c6", name: "Grade 5", category: "Children" },
  { _id: "c7", name: "Grade 6", category: "Children" },
  { _id: "c8", name: "Grade 7", category: "Children" },
];

const ADULT_CLASSES = [
  { _id: "a1", name: "Grade 7", category: "Adult" },
  { _id: "a2", name: "Grade 8", category: "Adult" },
  { _id: "a3", name: "Grade 9", category: "Adult" },
  { _id: "a4", name: "Grade 10", category: "Adult" },
  { _id: "a5", name: "Grade 11", category: "Adult" },
  { _id: "a6", name: "Grade 12", category: "Adult" },
];

export default function ClassesPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Children" | "Adult" | null
  >(null);

  const columns = [
    { key: "name", label: "Class Name" },
    { key: "category", label: "Category" },
  ];

  const handleCategorySelect = (category: "Children" | "Adult") => {
    setSelectedCategory(category);
  };

  const currentData =
    selectedCategory === "Children" ? CHILDREN_CLASSES : ADULT_CLASSES;

  if (selectedCategory) {
    return (
      <div className="p-8 space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedCategory(null)}
          >
            <ArrowLeft size={18} />
          </Button>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {selectedCategory} Classes
            </h2>
            <p className="text-muted-foreground mt-1">
              Manage {selectedCategory.toLowerCase()} Sunday School classes
            </p>
          </div>
          <div className="ml-auto">
            <Link href="/admin/classes/new">
              <Button size="lg" className="gap-2">
                <Plus size={18} />
                Add Class
              </Button>
            </Link>
          </div>
        </div>

        <DataTable
          data={currentData}
          columns={columns}
          searchPlaceholder={`Search ${selectedCategory.toLowerCase()} classes...`}
          actions={(cls) => (
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                <Edit size={16} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:text-destructive"
                onClick={() => alert("Static mode: Delete not implemented")}
              >
                <Trash2 size={16} />
              </Button>
            </div>
          )}
        />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Classes Manager</h2>
          <p className="text-muted-foreground mt-1">
            Select a category to view classes
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-8">
        {/* Children Card */}
        <Card
          className="hover:shadow-lg transition-all cursor-pointer border-l-4 border-l-primary group"
          onClick={() => handleCategorySelect("Children")}
        >
          <CardContent className="p-12 flex flex-col items-center justify-center space-y-6">
            <div className="h-24 w-24 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center text-primary">
              <Baby size={48} />
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold">Children</h3>
              <p className="text-muted-foreground mt-2">
                Kindergarten - Grade 7
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Adult Card */}
        <Card
          className="hover:shadow-lg transition-all cursor-pointer border-l-4 border-l-primary group"
          onClick={() => handleCategorySelect("Adult")}
        >
          <CardContent className="p-12 flex flex-col items-center justify-center space-y-6">
            <div className="h-24 w-24 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center text-primary">
              <GraduationCap size={48} />
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold">Adult</h3>
              <p className="text-muted-foreground mt-2">Grade 7 - Grade 12</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
