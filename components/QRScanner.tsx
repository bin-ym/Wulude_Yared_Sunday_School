"use client";

import { useEffect, useRef, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

interface QRScannerProps {
  onScan: (decodedText: string) => void;
}

const QRScanner = ({ onScan }: QRScannerProps) => {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const [scanResult, setScanResult] = useState<string | null>(null);

  useEffect(() => {
    // Only initialize if not already initialized
    if (!scannerRef.current) {
      const scanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: { width: 250, height: 250 } },
        /* verbose= */ false,
      );

      scanner.render(
        (decodedText) => {
          setScanResult(decodedText);
          onScan(decodedText);
          // Optional: Stop scanning after match if desired
          // scanner.clear();
        },
        (error) => {
          // console.warn(error);
        },
      );
      scannerRef.current = scanner;
    }

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch((error) => {
          console.error("Failed to clear html5-qrcode scanner. ", error);
        });
      }
    };
  }, [onScan]);

  return (
    <div className="w-full max-w-md mx-auto">
      <div id="reader" className="w-full"></div>
      {scanResult && (
        <p className="text-center mt-2 text-green-600 font-bold">
          Scanned: {scanResult}
        </p>
      )}
    </div>
  );
};

export default QRScanner;
