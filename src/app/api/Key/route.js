import cryptoJs from "crypto-js";
import { NextResponse } from "next/server";

export async function GET() {
    const encryptionKey = cryptoJs.randomUUID();
    return NextResponse.json({ text: encryptionKey });
}
