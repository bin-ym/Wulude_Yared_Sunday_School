"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
} from "@/components/ui";
import { ArrowLeft, User, BookOpen, Mail } from "lucide-react";
import Link from "next/link";
import axios from "axios";

interface Coordinator {
  _id: string;
  name: string;
  email: string;
  role: string;
  assignedClasses: { _id: string; name: string; category: string }[];
}

export default function CoordinatorDetailsPage() {
  const { user } = useAuth();
  const { id } = useParams();
  const [coordinator, setCoordinator] = useState<Coordinator | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoordinator = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/coordinators/${id}`,
          {
            headers: { Authorization: `Bearer ${user?.token}` },
          },
        );
        setCoordinator(response.data);
      } catch (error) {
        console.error("Failed to fetch coordinator:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCoordinator();
  }, [id, user]);

  if (loading) return <div className="p-8">Loading details...</div>;
  if (!coordinator) return <div className="p-8">Coordinator not found.</div>;

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/coordinators">
          <Button variant="ghost" size="sm">
            <ArrowLeft size={18} />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Coordinator Details</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Full Name
              </label>
              <p className="text-lg font-medium">{coordinator.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Email
              </label>
              <p className="text-lg font-medium flex items-center gap-2">
                <Mail size={16} />
                {coordinator.email}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Role
              </label>
              <p className="text-lg font-medium capitalize badge">
                {coordinator.role}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Assigned Classes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {coordinator.assignedClasses &&
            coordinator.assignedClasses.length > 0 ? (
              <div className="space-y-2">
                {coordinator.assignedClasses.map((cls) => (
                  <div
                    key={cls._id}
                    className="p-3 bg-muted rounded-md flex justify-between items-center"
                  >
                    <span className="font-medium">{cls.name}</span>
                    <span className="text-xs px-2 py-1 bg-background rounded border">
                      {cls.category}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground italic">
                No classes assigned yet.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
