import { NextRequest, NextResponse } from "next/server";
import { generateRandomIMEI, generateMultipleIMEIs, validateIMEI, getTACInfo } from "@/lib/imei-utils";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { count = 1, tacCode, useDifferentTacs = true } = body;

    // Validate input parameters
    if (count < 1 || count > 50) {
      return NextResponse.json(
        { error: "Count must be between 1 and 50" },
        { status: 400 }
      );
    }

    if (tacCode && (typeof tacCode !== "string" || !/^\d{8}$/.test(tacCode))) {
      return NextResponse.json(
        { error: "TAC code must be exactly 8 digits" },
        { status: 400 }
      );
    }

    // Generate IMEIs
    let imeis: string[] = [];
    
    if (count === 1) {
      imeis = [generateRandomIMEI(tacCode)];
    } else {
      imeis = generateMultipleIMEIs(count, useDifferentTacs);
    }

    // Process and validate each IMEI
    const results = imeis.map(imei => {
      const validation = validateIMEI(imei);
      const tacInfo = getTACInfo(validation.tac);
      
      return {
        imei,
        formatted: `${imei.substring(0, 2)} ${imei.substring(2, 8)} ${imei.substring(8, 14)} ${imei.substring(14, 15)}`,
        tac: validation.tac,
        snr: validation.snr,
        checkDigit: validation.checkDigit,
        manufacturer: tacInfo?.manufacturer,
        deviceType: tacInfo?.deviceType,
        model: tacInfo?.model,
        isValid: validation.isValid
      };
    });

    return NextResponse.json({
      success: true,
      count: results.length,
      imeis: results,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error("Error generating IMEI:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "IMEI Generator API",
    description: "Use POST method to generate IMEI numbers",
    parameters: {
      count: "Number of IMEIs to generate (1-50, default: 1)",
      tacCode: "Optional 8-digit TAC code",
      useDifferentTacs: "Whether to use different TACs for multiple IMEIs (default: true)"
    },
    example: {
      count: 5,
      tacCode: "35209406",
      useDifferentTacs: true
    }
  });
}