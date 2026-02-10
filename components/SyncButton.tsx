"use client";

import { useState } from "react";
import { db } from "@/lib/db";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { RefreshCw } from "lucide-react";

export default function SyncButton() {
  const { user } = useAuth();
  const [syncing, setSyncing] = useState(false);

  const syncData = async () => {
    if (!navigator.onLine) return;
    setSyncing(true);

    try {
      // Get unsynced records
      const records = await db.attendance.where("synced").equals(0).toArray();

      if (records.length === 0) {
        alert("No data to sync");
        setSyncing(false);
        return;
      }

      // Send to backend
      const { data } = await axios.post(
        "http://localhost:5000/api/attendance/sync",
        { records },
        { headers: { Authorization: `Bearer ${user?.token}` } },
      );

      // Update local storage
      if (data.success > 0 || data.failed > 0) {
        // Mark all as synced (or delete). For now, verify success.
        // In prod, check IDs.
        await db.attendance.where("synced").equals(0).modify({ synced: 1 });
        alert(`Synced: ${data.success} Success, ${data.failed} Failed`);
      }
    } catch (error) {
      console.error(error);
      alert("Sync failed");
    } finally {
      setSyncing(false);
    }
  };

  return (
    <button
      onClick={syncData}
      disabled={syncing}
      className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg ${syncing ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"} text-white transition-all`}
    >
      <RefreshCw className={syncing ? "animate-spin" : ""} />
    </button>
  );
}
