"use client";

import { useState, useEffect } from "react";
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

export default function NewCoordinatorPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [classes, setClasses] = useState<{ _id: string; name: string }[]>([]);
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);

  useEffect(() => {
    const fetchClasses = async () => {
      if (!user) return; // Prevent fetch if no user
      try {
        const res = await axios.get("http://localhost:5000/api/classes", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setClasses(res.data);
      } catch (e) {
        console.error(e);
      }
    };
    fetchClasses();
  }, [user]);

  const handleClassToggle = (classId: string) => {
    setSelectedClasses((prev) =>
      prev.includes(classId)
        ? prev.filter((id) => id !== classId)
        : [...prev, classId],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!user) {
      alert("You must be logged in.");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/coordinators",
        { ...formData, role: "coordinator", assignedClasses: selectedClasses },
        {
          headers: { Authorization: `Bearer ${user.token}` },
        },
      );

      router.push("/admin/coordinators");
    } catch (error) {
      console.error("Failed to create coordinator:", error);
      alert("Failed to create coordinator. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/coordinators">
            <Button variant="ghost" size="sm">
              <ArrowLeft size={18} />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Add New Coordinator</h1>
            <p className="text-muted-foreground mt-1">
              Create a new coordinator account
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Coordinator Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name *</label>
                <Input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email *</label>
                <Input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Password *</label>
                <Input
                  required
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="••••••••"
                  minLength={6}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Assign Classes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 max-h-60 overflow-y-auto">
                {classes.length > 0 ? (
                  classes.map((cls) => (
                    <label
                      key={cls._id}
                      className="flex items-center space-x-2 p-2 rounded hover:bg-muted/50 border cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="h-4 w-4"
                        checked={selectedClasses.includes(cls._id)}
                        onChange={() => handleClassToggle(cls._id)}
                      />
                      <span className="text-sm">{cls.name}</span>
                    </label>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground col-span-2">
                    No classes available to assign. Create classes first.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Link href="/admin/coordinators">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={loading} className="gap-2">
              <Save size={18} />
              {loading ? "Saving..." : "Save Coordinator"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
