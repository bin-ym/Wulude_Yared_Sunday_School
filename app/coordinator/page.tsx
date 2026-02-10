"use client";

import { useState, useEffect } from "react";
import QRScanner from "@/components/QRScanner";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { db } from "@/lib/db";
import {
  Wifi,
  WifiOff,
  Users,
  QrCode,
  LogOut,
  CheckCircle2,
} from "lucide-react";
import SyncButton from "@/components/SyncButton";
import { Card, CardContent, Button, Input } from "@/components/ui";

export default function CoordinatorDashboard() {
  const { user, logout } = useAuth();
  const [mode, setMode] = useState<"scan" | "manual">("scan");
  const [online, setOnline] = useState(true);
  const [scannedId, setScannedId] = useState("");
  const [manualId, setManualId] = useState("");
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error" | "info";
  } | null>(null);

  useEffect(() => {
    setOnline(navigator.onLine);
    window.addEventListener("online", () => setOnline(true));
    window.addEventListener("offline", () => setOnline(false));

    return () => {
      window.removeEventListener("online", () => setOnline(true));
      window.removeEventListener("offline", () => setOnline(false));
    };
  }, []);

  // Clear message after 3 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleAttendance = async (studentId: string) => {
    const today = new Date().toISOString();

    const payload = {
      studentId,
      classId: "TODO_CLASS_ID",
      date: today,
      scanMethod: mode,
      status: "present",
    };

    if (online) {
      try {
        await axios.post("http://localhost:5000/api/attendance", payload, {
          headers: { Authorization: `Bearer ${user?.token}` },
        });
        setMessage({ text: `Marked: ${studentId}`, type: "success" });
        setScannedId("");
      } catch (error: any) {
        setMessage({
          text: error.response?.data?.message || "Failed",
          type: "error",
        });
      }
    } else {
      await db.attendance.add({
        studentId: payload.studentId,
        classId: "TODO_CLASS_ID",
        date: payload.date,
        scanMethod: payload.scanMethod as "qr" | "manual",
        status: "present",
        synced: 0,
      });
      setMessage({ text: `Saved Offline: ${studentId}`, type: "info" });
    }
  };

  const onScan = (decodedText: string) => {
    if (decodedText !== scannedId) {
      setScannedId(decodedText);
      handleAttendance(decodedText);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualId.trim()) return;
    handleAttendance(manualId);
    setManualId("");
  };

  return (
    <div className="min-h-screen bg-muted/40 font-sans pb-24">
      {/* Mobile Header */}
      <header className="bg-background border-b border-border p-4 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="relative h-8 w-8">
            <img
              src="/Wulude_Yared_logo.png"
              alt="Logo"
              className="object-contain h-full w-full"
            />
          </div>
          <div>
            <h1 className="text-lg font-bold">Attendance</h1>
            <p className="text-xs text-muted-foreground">{user?.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div
            className={`px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${online ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
          >
            {online ? <Wifi size={12} /> : <WifiOff size={12} />}
            {online ? "Online" : "Offline"}
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={logout}
            className="h-8 w-8 p-0 rounded-full"
          >
            <LogOut size={16} />
          </Button>
        </div>
      </header>

      <main className="p-4 max-w-md mx-auto space-y-6">
        {/* Toggle */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-muted rounded-xl">
          <button
            onClick={() => setMode("scan")}
            className={`py-2 text-sm font-medium rounded-lg transition-all ${mode === "scan" ? "bg-background shadow text-foreground" : "text-muted-foreground"}`}
          >
            <QrCode size={16} className="inline mr-2" /> Scanner
          </button>
          <button
            onClick={() => setMode("manual")}
            className={`py-2 text-sm font-medium rounded-lg transition-all ${mode === "manual" ? "bg-background shadow text-foreground" : "text-muted-foreground"}`}
          >
            <Users size={16} className="inline mr-2" /> Manual
          </button>
        </div>

        {/* Content Area */}
        <Card className="border-none shadow-md overflow-hidden bg-background">
          <CardContent className="p-0">
            {mode === "scan" ? (
              <div className="p-4 flex flex-col items-center justify-center min-h-[300px] bg-black/5 relative">
                {/* Scanner Placeholder Logic for nicer UI */}
                <div className="w-full aspect-square max-w-[280px] bg-black rounded-lg overflow-hidden relative shadow-inner">
                  <QRScanner onScan={onScan} />
                  <div className="absolute inset-0 border-2 border-white/30 rounded-lg pointer-events-none"></div>
                  {/* Scanning line animation could go here */}
                </div>
                <p className="mt-4 text-sm text-muted-foreground text-center">
                  Center QR code within frame
                </p>
              </div>
            ) : (
              <div className="p-6 space-y-4">
                <div className="text-center mb-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                    <Users size={24} />
                  </div>
                  <h3 className="mt-2 font-semibold">Manual Entry</h3>
                </div>
                <form onSubmit={handleManualSubmit} className="space-y-4">
                  <Input
                    placeholder="Student ID (e.g. WY-102)"
                    value={manualId}
                    onChange={(e) => setManualId(e.target.value)}
                    className="text-center text-lg tracking-widest h-12 uppercase"
                  />
                  <Button size="lg" className="w-full h-12 text-base">
                    Mark Present
                  </Button>
                </form>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Feedback Toast (Inline) */}
        {message && (
          <div
            className={`flex items-center gap-3 p-4 rounded-xl shadow-lg animate-in slide-in-from-bottom-5 fade-in ${
              message.type === "success"
                ? "bg-green-600 text-white"
                : message.type === "error"
                  ? "bg-red-600 text-white"
                  : "bg-blue-600 text-white"
            }`}
          >
            {message.type === "success" && <CheckCircle2 size={24} />}
            <span className="font-semibold">{message.text}</span>
          </div>
        )}
      </main>

      {/* Sync Button Floating */}
      <SyncButton />
    </div>
  );
}
