import { NextResponse } from "next/server";

export async function GET() {
    const key = crypto.randomUUID();  // crypto only works on NextJS API Routes & Node Server
    return NextResponse.json({ text: key });
}
