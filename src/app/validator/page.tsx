"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { 
  analyzeIMEI,
  IMEIAnalysis
} from "@/lib/imei-utils";

export default function ValidatorPage() {
  const [imeiInput, setImeiInput] = useState<string>("");
  const [analysis, setAnalysis] = useState<IMEIAnalysis | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  const handleValidateIMEI = async () => {
    if (!imeiInput.trim()) return;
    
    setIsValidating(true);
    
    try {
      // Simulate API validation delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const result = analyzeIMEI(imeiInput.trim());
      setAnalysis(result);
    } catch (error) {
      console.error("Error validating IMEI:", error);
    } finally {
      setIsValidating(false);
    }
  };

  const handleInputChange = (value: string) => {
    // Allow only digits, spaces, and dashes for formatting
    const cleaned = value.replace(/[^\d\s-]/g, "");
    setImeiInput(cleaned);
    
    // Clear analysis if input is cleared
    if (!cleaned.trim()) {
      setAnalysis(null);
    }
  };

  const clearAll = () => {
    setImeiInput("");
    setAnalysis(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white flex items-center justify-center gap-3">
          <span className="text-5xl">✅</span>
          IMEI Validator
        </h1>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto">
          Validate IMEI format, structure, and checksum using the Luhn algorithm. 
          Get detailed analysis including manufacturer information and device type.
        </p>
      </div>

      {/* Validator Input */}
      <Card className="bg-slate-800/50 border-slate-600">
        <CardHeader>
          <CardTitle className="text-blue-400 flex items-center gap-2">
            <span>🔍</span>
            IMEI Validation
          </CardTitle>
          <CardDescription>
            Enter a 15-digit IMEI number to validate and analyze its structure
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="imei-input" className="text-slate-200">
              IMEI Number (15 digits)
            </Label>
            <Input
              id="imei-input"
              type="text"
              placeholder="Enter IMEI (e.g., 123456789012345)"
              value={imeiInput}
              onChange={(e) => handleInputChange(e.target.value)}
              className="bg-slate-700 border-slate-600 text-slate-200 font-mono text-lg"
              maxLength={17} // Allow for potential formatting
            />
            <p className="text-slate-400 text-sm">
              Enter digits only or use spaces/dashes for formatting
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleValidateIMEI}
              disabled={isValidating || !imeiInput.trim()}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
            >
              {isValidating ? "🔄 Validating..." : "✅ Validate IMEI"}
            </Button>
            <Button
              onClick={clearAll}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800"
            >
              🗑️ Clear
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Validation Results */}
      {analysis && (
        <>
          {/* Validation Status */}
          <Card className="bg-slate-800/50 border-slate-600">
            <CardHeader>
              <CardTitle className={`flex items-center gap-2 ${analysis.basic.isValid ? 'text-green-400' : 'text-red-400'}`}>
                <span>{analysis.basic.isValid ? '✅' : '❌'}</span>
                Validation Result
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Status Badge */}
                <div>
                  <Badge 
                    className={`text-lg px-4 py-2 ${
                      analysis.basic.isValid 
                        ? 'bg-green-600 hover:bg-green-700' 
                        : 'bg-red-600 hover:bg-red-700'
                    }`}
                  >
                    {analysis.basic.isValid ? '✅ Valid IMEI' : '❌ Invalid IMEI'}
                  </Badge>
                </div>

                {/* Formatted IMEI */}
                <div className="bg-slate-700/50 rounded p-4">
                  <div className="text-slate-300 text-sm mb-1">Formatted IMEI:</div>
                  <div className="font-mono text-2xl text-blue-300">{analysis.formatted}</div>
                </div>

                {/* Errors */}
                {analysis.basic.errors.length > 0 && (
                  <Alert className="bg-red-900/20 border-red-500/30">
                    <div className="text-red-400">
                      <AlertDescription>
                        <div className="space-y-1">
                          <p className="font-semibold">Validation Errors:</p>
                          <ul className="list-disc list-inside space-y-1">
                            {analysis.basic.errors.map((error, index) => (
                              <li key={index} className="text-sm">{error}</li>
                            ))}
                          </ul>
                        </div>
                      </AlertDescription>
                    </div>
                  </Alert>
                )}
              </div>
            </CardContent>
          </Card>

          {/* IMEI Structure Analysis */}
          <Card className="bg-slate-800/50 border-slate-600">
            <CardHeader>
              <CardTitle className="text-purple-400 flex items-center gap-2">
                <span>🔬</span>
                Structure Analysis
              </CardTitle>
              <CardDescription>
                Detailed breakdown of IMEI components and their meanings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(analysis.structure).map(([key, component]) => {
                  const comp = component as { value: string; description: string };
                  return (
                    <div key={key} className="bg-slate-700/30 rounded p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-slate-200 font-semibold capitalize">{key}</h4>
                        <Badge variant="outline" className="font-mono">
                          {comp.value}
                        </Badge>
                      </div>
                      <p className="text-slate-400 text-sm">{comp.description}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Device Information */}
          {(analysis.basic.manufacturer || analysis.tacInfo) && (
            <Card className="bg-slate-800/50 border-slate-600">
              <CardHeader>
                <CardTitle className="text-orange-400 flex items-center gap-2">
                  <span>📱</span>
                  Device Information
                </CardTitle>
                <CardDescription>
                  Manufacturer and device details from TAC database
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {analysis.basic.manufacturer && (
                    <div className="bg-slate-700/30 rounded p-3">
                      <div className="text-slate-400 text-sm">Manufacturer</div>
                      <div className="text-slate-200 font-semibold">{analysis.basic.manufacturer}</div>
                    </div>
                  )}
                  {analysis.basic.deviceType && (
                    <div className="bg-slate-700/30 rounded p-3">
                      <div className="text-slate-400 text-sm">Device Type</div>
                      <div className="text-slate-200 font-semibold">{analysis.basic.deviceType}</div>
                    </div>
                  )}
                  {analysis.tacInfo?.model && (
                    <div className="bg-slate-700/30 rounded p-3">
                      <div className="text-slate-400 text-sm">Model</div>
                      <div className="text-slate-200 font-semibold">{analysis.tacInfo.model}</div>
                    </div>
                  )}
                  <div className="bg-slate-700/30 rounded p-3">
                    <div className="text-slate-400 text-sm">TAC Code</div>
                    <div className="text-slate-200 font-mono">{analysis.basic.tac}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {/* Educational Information */}
      <Alert className="bg-blue-900/20 border-blue-500/30">
        <div className="flex items-start space-x-3">
          <div className="text-2xl text-blue-400">ℹ️</div>
          <div>
            <AlertDescription className="text-blue-200">
              <div className="space-y-2">
                <p className="font-semibold">IMEI Validation Process:</p>
                <ul className="text-sm space-y-1 list-disc list-inside">
                  <li><strong>Format Check:</strong> Ensures 15-digit numeric format</li>
                  <li><strong>Luhn Algorithm:</strong> Validates mathematical checksum</li>
                  <li><strong>TAC Lookup:</strong> Identifies manufacturer and device type</li>
                  <li><strong>Structure Analysis:</strong> Breaks down TAC, SNR, and check digit</li>
                </ul>
                <p className="text-sm mt-3 bg-blue-800/30 p-2 rounded">
                  <strong>Note:</strong> This validation checks mathematical validity only. 
                  It does not verify if the IMEI is registered or assigned to an actual device.
                </p>
              </div>
            </AlertDescription>
          </div>
        </div>
      </Alert>
    </div>
  );
}