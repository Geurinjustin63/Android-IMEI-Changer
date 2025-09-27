"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  generateRandomIMEI, 
  generateMultipleIMEIs, 
  formatIMEI, 
  validateIMEI,
  TAC_DATABASE,
  getTACInfo,
  TAC_INFO
} from "@/lib/imei-utils";

interface GeneratedIMEI {
  imei: string;
  formatted: string;
  manufacturer?: string;
  deviceType?: string;
  tac: string;
}

export default function GeneratorPage() {
  const [generatedIMEIs, setGeneratedIMEIs] = useState<GeneratedIMEI[]>([]);
  const [selectedTAC, setSelectedTAC] = useState<string>("");
  const [customTAC, setCustomTAC] = useState<string>("");
  const [generateCount, setGenerateCount] = useState<number>(1);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateIMEI = async () => {
    setIsGenerating(true);
    
    try {
      // Simulate API call delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      let imeis: string[] = [];
      const tacCode = selectedTAC === "custom" ? customTAC : selectedTAC;
      
      if (generateCount === 1) {
        imeis = [generateRandomIMEI(tacCode || undefined)];
      } else {
        imeis = generateMultipleIMEIs(generateCount, selectedTAC === "");
      }
      
      const processedIMEIs: GeneratedIMEI[] = imeis.map(imei => {
        const validation = validateIMEI(imei);
        const tacInfo = getTACInfo(validation.tac);
        
        return {
          imei,
          formatted: formatIMEI(imei),
          manufacturer: tacInfo?.manufacturer,
          deviceType: tacInfo?.deviceType,
          tac: validation.tac
        };
      });
      
      setGeneratedIMEIs(processedIMEIs);
    } catch (error) {
      console.error("Error generating IMEI:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const availableTACs: [string, TAC_INFO][] = Object.entries(TAC_DATABASE);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white flex items-center justify-center gap-3">
          <span className="text-5xl">⚙️</span>
          IMEI Generator
        </h1>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto">
          Generate mathematically valid IMEI numbers using the industry-standard Luhn algorithm. 
          For educational and security research purposes only.
        </p>
      </div>

      {/* Generator Controls */}
      <Card className="bg-slate-800/50 border-slate-600">
        <CardHeader>
          <CardTitle className="text-blue-400 flex items-center gap-2">
            <span>🎛️</span>
            Generation Options
          </CardTitle>
          <CardDescription>
            Configure IMEI generation parameters and options
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* TAC Selection */}
            <div className="space-y-2">
              <Label htmlFor="tac-select" className="text-slate-200">
                TAC Code Selection
              </Label>
              <Select value={selectedTAC} onValueChange={setSelectedTAC}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-slate-200">
                  <SelectValue placeholder="Select TAC or use random" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="">Random TAC</SelectItem>
                  <SelectItem value="custom">Custom TAC</SelectItem>
                  {availableTACs.map(([tac, info]) => (
                    <SelectItem key={tac} value={tac}>
                      {tac} - {info.manufacturer} {info.deviceType}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Generate Count */}
            <div className="space-y-2">
              <Label htmlFor="count" className="text-slate-200">
                Number to Generate
              </Label>
              <Select value={generateCount.toString()} onValueChange={(val) => setGenerateCount(parseInt(val))}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-slate-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="1">1 IMEI</SelectItem>
                  <SelectItem value="5">5 IMEIs</SelectItem>
                  <SelectItem value="10">10 IMEIs</SelectItem>
                  <SelectItem value="20">20 IMEIs</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Custom TAC Input */}
          {selectedTAC === "custom" && (
            <div className="space-y-2">
              <Label htmlFor="custom-tac" className="text-slate-200">
                Custom TAC Code (8 digits)
              </Label>
              <Input
                id="custom-tac"
                type="text"
                placeholder="Enter 8-digit TAC code"
                value={customTAC}
                onChange={(e) => setCustomTAC(e.target.value.replace(/\D/g, "").slice(0, 8))}
                className="bg-slate-700 border-slate-600 text-slate-200"
                maxLength={8}
              />
              {customTAC && customTAC.length !== 8 && (
                <p className="text-yellow-400 text-sm">TAC code must be exactly 8 digits</p>
              )}
            </div>
          )}

          {/* Generate Button */}
          <Button
            onClick={handleGenerateIMEI}
            disabled={isGenerating || (selectedTAC === "custom" && customTAC.length !== 8)}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
            size="lg"
          >
            {isGenerating ? "🔄 Generating..." : `🎲 Generate ${generateCount} IMEI${generateCount > 1 ? 's' : ''}`}
          </Button>
        </CardContent>
      </Card>

      {/* Generated IMEIs Display */}
      {generatedIMEIs.length > 0 && (
        <Card className="bg-slate-800/50 border-slate-600">
          <CardHeader>
            <CardTitle className="text-green-400 flex items-center gap-2">
              <span>📱</span>
              Generated IMEIs ({generatedIMEIs.length})
            </CardTitle>
            <CardDescription>
              Click on any IMEI to copy to clipboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {generatedIMEIs.map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-700/50 rounded-lg p-4 hover:bg-slate-700/70 transition-colors cursor-pointer group"
                  onClick={() => copyToClipboard(item.imei)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-mono text-lg text-blue-300 group-hover:text-blue-200">
                      {item.formatted}
                    </div>
                    <div className="text-slate-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      📋 Click to copy
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-slate-400">
                    <div>
                      <span className="text-slate-500">TAC:</span> {item.tac}
                    </div>
                    {item.manufacturer && (
                      <div>
                        <span className="text-slate-500">Manufacturer:</span> {item.manufacturer}
                      </div>
                    )}
                    {item.deviceType && (
                      <div>
                        <span className="text-slate-500">Type:</span> {item.deviceType}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Educational Information */}
      <Alert className="bg-blue-900/20 border-blue-500/30">
        <div className="flex items-start space-x-3">
          <div className="text-2xl text-blue-400">ℹ️</div>
          <div>
            <AlertDescription className="text-blue-200">
              <div className="space-y-2">
                <p className="font-semibold">How IMEI Generation Works:</p>
                <ul className="text-sm space-y-1 list-disc list-inside">
                  <li><strong>TAC (8 digits):</strong> Type Allocation Code - identifies manufacturer and device model</li>
                  <li><strong>SNR (6 digits):</strong> Serial Number - unique identifier within TAC group</li>
                  <li><strong>Check Digit (1 digit):</strong> Calculated using Luhn algorithm for validation</li>
                </ul>
                <p className="text-sm mt-3 bg-blue-800/30 p-2 rounded">
                  <strong>Note:</strong> All generated IMEIs are mathematically valid but should only be used for 
                  educational purposes and security research. Never use for illegal activities.
                </p>
              </div>
            </AlertDescription>
          </div>
        </div>
      </Alert>
    </div>
  );
}