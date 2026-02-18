
import { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { Button } from '@/components/ui/button';

interface QRScannerProps {
  onScan: (result: string) => void;
}

export default function QRScanner({ onScan }: QRScannerProps) {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    scannerRef.current = new Html5QrcodeScanner(
      "qr-reader",
      { fps: 10, qrbox: { width: 250, height: 250 } },
      false
    );

    scannerRef.current.render(
      (result) => {
        if (scannerRef.current) {
          scannerRef.current.clear();
          onScan(result);
        }
      },
      (error) => {
        console.error(error);
      }
    );

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear();
      }
    };
  }, [onScan]);

  return (
    <div className="space-y-4">
      <div id="qr-reader" className="w-full max-w-sm mx-auto" />
      <p className="text-center text-gray-500 text-sm">
        Please scan the QR code on the resident's unit to verify delivery
      </p>
    </div>
  );
}
