import { NextRequest, NextResponse } from "next/server";
import { analyzeIMEI } from "@/lib/imei-utils";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { imei } = body;

    // Validate input
    if (!imei || typeof imei !== "string") {
      return NextResponse.json(
        { error: "IMEI is required and must be a string" },
        { status: 400 }
      );
    }

    // Clean and validate IMEI format
    const cleanImei = imei.replace(/[\s-]/g, "");
    
    if (cleanImei.length !== 15) {
      return NextResponse.json(
        { error: "IMEI must be exactly 15 digits" },
        { status: 400 }
      );
    }

    if (!/^\d+$/.test(cleanImei)) {
      return NextResponse.json(
        { error: "IMEI must contain only digits" },
        { status: 400 }
      );
    }

    // Analyze IMEI
    const analysis = analyzeIMEI(cleanImei);

    return NextResponse.json({
      success: true,
      imei: cleanImei,
      analysis: {
        isValid: analysis.basic.isValid,
        formatted: analysis.formatted,
        tac: analysis.basic.tac,
        snr: analysis.basic.snr,
        checkDigit: analysis.basic.checkDigit,
        manufacturer: analysis.basic.manufacturer,
        deviceType: analysis.basic.deviceType,
        model: analysis.tacInfo?.model,
        errors: analysis.basic.errors,
        structure: analysis.structure
      },
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error("Error validating IMEI:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "IMEI Validator API",
    description: "Use POST method to validate and analyze IMEI numbers",
    parameters: {
      imei: "15-digit IMEI number (required)"
    },
    example: {
      imei: "123456789012345"
    },
    response: {
      success: "boolean",
      analysis: {
        isValid: "boolean",
        formatted: "string (formatted IMEI)",
        tac: "string (8-digit TAC)",
        snr: "string (6-digit Serial Number)",
        checkDigit: "string (1-digit check digit)",
        manufacturer: "string (if known)",
        deviceType: "string (if known)",
        model: "string (if known)",
        errors: "array (validation errors)",
        structure: "object (component breakdown)"
      }
    }
  });
}