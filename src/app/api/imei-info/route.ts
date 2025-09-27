import { NextRequest, NextResponse } from "next/server";
import { TAC_DATABASE, getTACInfo, TAC_INFO } from "@/lib/imei-utils";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tac = searchParams.get("tac");

  if (tac) {
    // Get specific TAC information
    if (!/^\d{8}$/.test(tac)) {
      return NextResponse.json(
        { error: "TAC must be exactly 8 digits" },
        { status: 400 }
      );
    }

    const tacInfo = getTACInfo(tac);
    
    if (!tacInfo) {
      return NextResponse.json({
        success: false,
        message: "TAC code not found in database",
        tac,
        timestamp: new Date().toISOString()
      });
    }

    return NextResponse.json({
      success: true,
      tac,
      info: tacInfo,
      timestamp: new Date().toISOString()
    });
  }

  // Return all available TAC codes
  const tacList = Object.entries(TAC_DATABASE).map(([tacCode, info]) => {
    const tacInfo = info as TAC_INFO;
    return {
      tac: tacCode,
      manufacturer: tacInfo.manufacturer,
      deviceType: tacInfo.deviceType,
      model: tacInfo.model
    };
  });

  return NextResponse.json({
    success: true,
    message: "IMEI TAC Database",
    totalCount: tacList.length,
    tacCodes: tacList,
    timestamp: new Date().toISOString()
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { manufacturer, deviceType } = body;

    let filteredTacs = Object.entries(TAC_DATABASE);

    if (manufacturer) {
      filteredTacs = filteredTacs.filter(([, info]) => {
        const tacInfo = info as TAC_INFO;
        return tacInfo.manufacturer.toLowerCase().includes(manufacturer.toLowerCase());
      });
    }

    if (deviceType) {
      filteredTacs = filteredTacs.filter(([, info]) => {
        const tacInfo = info as TAC_INFO;
        return tacInfo.deviceType.toLowerCase().includes(deviceType.toLowerCase());
      });
    }

    const results = filteredTacs.map(([tacCode, info]) => {
      const tacInfo = info as TAC_INFO;
      return {
        tac: tacCode,
        manufacturer: tacInfo.manufacturer,
        deviceType: tacInfo.deviceType,
        model: tacInfo.model
      };
    });

    return NextResponse.json({
      success: true,
      message: "Filtered TAC results",
      totalCount: results.length,
      filters: { manufacturer, deviceType },
      tacCodes: results,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error("Error filtering TAC codes:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// OPTIONS method for CORS
export async function OPTIONS() {
  return NextResponse.json(
    { message: "CORS preflight" },
    {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    }
  );
}