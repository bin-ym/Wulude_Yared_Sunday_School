import QRCode from "react-qr-code";

export default function QRCodeCard({ student }: { student: any }) {
  return (
    <div className="print-card flex flex-col items-center gap-4 rounded-2xl p-4">
      <div className="text-center">
        <h2 className="text-lg font-semibold">{student.firstName} {student.lastName}</h2>
        <p className="text-xs text-[var(--ink-soft)]">ID: {student._id}</p>
      </div>
      <QRCode value={student.qrToken} size={140} />
      <p className="text-xs text-[var(--ink-soft)]">{student.classId?.name || ""}</p>
    </div>
  );
}
