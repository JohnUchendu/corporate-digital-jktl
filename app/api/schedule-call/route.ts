import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { fullName, email, company, phone, message } =
      await request.json();

    // In production, integrate with email service (Resend, SendGrid, etc.)
    // For now, log to console
    console.log("New strategy call booking:", {
      fullName,
      email,
      company,
      phone,
      message,
      timestamp: new Date().toISOString(),
    });

    // Simulate sending confirmation email
    console.log(`Confirmation email would be sent to ${email}`);

    return NextResponse.json(
      { success: true, message: "Call scheduled successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Schedule call error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to schedule call" },
      { status: 500 }
    );
  }
}
