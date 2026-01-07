import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    user: "Satyam Upadhyay",
    email: "satyam@gmail.com",
  });
}
