import Dexie, { Table } from "dexie";

export interface OfflineAttendance {
  id?: number;
  studentId: string; // Mongo ID
  studentName?: string;
  classId: string;
  date: string; // ISO String
  scanMethod: "qr" | "manual";
  status: "present" | "absent" | "late";
  synced: number; // 0 = false, 1 = true
}

export interface CachedStudent {
  id: string; // Mongo ID
  firstName: string;
  lastName: string;
  studentId: string; // Printable ID
  qrToken: string;
  classId: string;
}

class AttendanceDB extends Dexie {
  attendance!: Table<OfflineAttendance>;
  students!: Table<CachedStudent>;

  constructor() {
    super("AttendanceDB");
    this.version(1).stores({
      attendance: "++id, studentId, date, synced",
      students: "id, studentId, classId, qrToken",
    });
  }
}

export const db = new AttendanceDB();
