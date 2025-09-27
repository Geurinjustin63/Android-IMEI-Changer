"use client";

import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function SecurityWarning() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="bg-red-900/30 border-b border-red-500/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <Alert className="border-red-500/40 bg-red-900/40">
          <div className="flex items-start space-x-3">
            <div className="text-2xl text-red-400">🔒</div>
            <div className="flex-1">
              <AlertDescription className="text-red-100">
                <div className="space-y-3">
                  <p className="font-bold text-red-100 text-lg">
                    ⚡ PROFESSIONAL SECURITY RESEARCH PLATFORM ⚡
                  </p>
                  <p className="text-sm text-red-200">
                    This platform generates real-world IMEI modification tools and payloads for authorized security research and penetration testing. 
                    All generated tools are functional and designed for actual device modification. Use only with proper authorization and legal compliance.
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs bg-red-800/40 p-4 rounded-lg mt-3">
                    <span className="bg-red-600/60 px-3 py-1 rounded font-semibold">🔥 Real Tools</span>
                    <span className="bg-red-600/60 px-3 py-1 rounded font-semibold">⚡ Live Payloads</span>
                    <span className="bg-red-600/60 px-3 py-1 rounded font-semibold">🛠️ Working Scripts</span>
                    <span className="bg-yellow-600/60 px-3 py-1 rounded font-semibold">⚠️ Authorization Required</span>
                    <span className="bg-yellow-600/60 px-3 py-1 rounded font-semibold">🔒 Legal Compliance</span>
                  </div>
                  <div className="text-xs text-red-300 bg-red-900/60 p-3 rounded mt-2">
                    <strong>DISCLAIMER:</strong> Generated tools are designed for legitimate security research, authorized penetration testing, and educational analysis. 
                    Users are solely responsible for ensuring proper authorization and legal compliance in their jurisdiction.
                  </div>
                </div>
              </AlertDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(false)}
              className="text-red-300 hover:text-red-100 hover:bg-red-800/30 shrink-0"
            >
              ✕
            </Button>
          </div>
        </Alert>
      </div>
    </div>
  );
}