"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui";
import { Plus, Trash2, Eye } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";

interface Coordinator {
  _id: string;
  name: string;
  email: string;
  role: string;
  assignedClasses: { name: string }[];
}

export default function CoordinatorsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [coordinators, setCoordinators] = useState<Coordinator[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCoordinators();
  }, []);

  const fetchCoordinators = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/coordinators",
        {
          headers: { Authorization: `Bearer ${user?.token}` },
        },
      );
      setCoordinators(response.data);
    } catch (error) {
      console.error("Failed to fetch coordinators:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this coordinator?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/coordinators/${id}`, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      fetchCoordinators();
    } catch (error) {
      console.error("Failed to delete coordinator:", error);
    }
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    {
      key: "assignedClasses",
      label: "Assigned Classes",
      render: (c: Coordinator) =>
        c.assignedClasses?.map((cl) => cl.name).join(", ") || "None",
    },
  ];

  if (loading) {
    return <div className="p-8">Loading coordinators...</div>;
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Coordinators</h2>
          <p className="text-muted-foreground mt-1">
            Manage coordinators and their permissions
          </p>
        </div>
        <Link href="/admin/coordinators/new">
          <Button size="lg" className="gap-2">
            <Plus size={18} />
            Add Coordinator
          </Button>
        </Link>
      </div>

      <DataTable
        data={coordinators}
        columns={columns}
        searchPlaceholder="Search coordinators..."
        actions={(coordinator) => (
          <>
            <Link href={`/admin/coordinators/${coordinator._id}`}>
              <Button variant="ghost" size="sm">
                <Eye size={16} />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              className="text-destructive hover:text-destructive"
              onClick={() => handleDelete(coordinator._id)}
            >
              <Trash2 size={16} />
            </Button>
          </>
        )}
      />
    </div>
  );
}
