"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Button,
} from "@/components/ui";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import axios from "axios";

export default function NewClassPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState<"Children" | "Adult">("Children");
  const [formData, setFormData] = useState({
    name: "Kindergarten",
    notes: "",
  });

  const PredefinedChildren = [
    "Kindergarten",
    "Grade 1",
    "Grade 2",
    "Grade 3",
    "Grade 4",
    "Grade 5",
    "Grade 6",
    "Grade 7",
  ];

  const PredefinedAdult = [
    "Grade 7",
    "Grade 8",
    "Grade 9",
    "Grade 10",
    "Grade 11",
    "Grade 12",
  ];

  const availableClasses =
    category === "Children" ? PredefinedChildren : PredefinedAdult;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:5000/api/classes",
        {
          ...formData,
          category,
          academicYear: "2016", // Defaulting to current year context
        },
        {
          headers: { Authorization: `Bearer ${user?.token}` },
        },
      );

      router.push("/admin/classes");
    } catch (error) {
      console.error("Failed to create class:", error);
      alert("Failed to create class. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/classes">
            <Button variant="ghost" size="sm">
              <ArrowLeft size={18} />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Create New Class</h1>
            <p className="text-muted-foreground mt-1">
              Add a new Sunday School class
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Class Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Category Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Category *</label>
                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant={category === "Children" ? "primary" : "outline"}
                    onClick={() => {
                      setCategory("Children");
                      setFormData({ ...formData, name: PredefinedChildren[0] });
                    }}
                    className="w-full"
                  >
                    Children
                  </Button>
                  <Button
                    type="button"
                    variant={category === "Adult" ? "primary" : "outline"}
                    onClick={() => {
                      setCategory("Adult");
                      setFormData({ ...formData, name: PredefinedAdult[0] });
                    }}
                    className="w-full"
                  >
                    Adult
                  </Button>
                </div>
              </div>

              {/* Class Name Input */}
              <div className="space-y-3">
                <label className="text-sm font-medium">Class Name *</label>
                <Input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g. Grade 1"
                />

                {/* Suggestions */}
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Suggestions:</p>
                  <div className="flex flex-wrap gap-2">
                    {availableClasses.map((cls) => (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setFormData({ ...formData, name: cls })}
                        className="px-3 py-1 text-xs rounded-full bg-secondary/50 hover:bg-secondary text-secondary-foreground transition-colors border border-border"
                      >
                        {cls}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Notes</label>
                <textarea
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  placeholder="Additional information about this class..."
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Link href="/admin/classes">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={loading} className="gap-2">
              <Save size={18} />
              {loading ? "Saving..." : "Save Class"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
