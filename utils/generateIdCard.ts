import jsPDF from "jspdf";

interface StudentData {
  firstName: string;
  lastName: string;
  studentId: string;
  qrToken: string; // URL or content for QR
  photoUrl?: string; // Optional image data
  class: string;
}

export const generateIdCard = async (student: StudentData) => {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: [85.6, 54], // Standard ID card size (CR80)
  });

  // Background / Border
  doc.setLineWidth(0.5);
  doc.rect(2, 2, 81.6, 50);

  // Header
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 150);
  doc.text("Wulude Yared Sunday School", 42.8, 8, { align: "center" });

  // Photo Placeholder
  doc.rect(5, 12, 20, 25);
  doc.setFontSize(6);
  doc.setTextColor(100);
  doc.text("Photo", 15, 25, { align: "center" });

  if (student.photoUrl) {
    // In real app, load image data here
    // doc.addImage(imgData, 'JPEG', 5, 12, 20, 25);
  }

  // Info
  doc.setFontSize(8);
  doc.setTextColor(0);
  doc.text(`Name: ${student.firstName} ${student.lastName}`, 30, 16);
  doc.text(`ID: ${student.studentId}`, 30, 21);
  doc.text(`Class: ${student.class}`, 30, 26);

  // QR Code Placeholder
  // You would typically use a library to generate QR image dataURI here
  // and add it to PDF. For now, we simulate.
  doc.rect(60, 12, 20, 20);
  doc.text("QR Code", 70, 22, { align: "center" });

  // Footer
  doc.setFontSize(6);
  doc.text("Valid on Sundays Only", 42.8, 50, { align: "center" });

  doc.save(`${student.studentId}_ID.pdf`);
};
