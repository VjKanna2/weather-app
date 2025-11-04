import { decrypt } from "@/lib/auth/security";
import { ConnectDB } from "@/lib/database/ConnectDB";
import UserData from "@/lib/database/Models/UserSchema";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (request) => {

    const { data, text } = await request.json();
    const { username, mailId } = decrypt(data, text);

    await ConnectDB();
    const isThereUser = await UserData.find({ mailId: mailId });

    if (isThereUser?.mailId === mailId) {
        return NextResponse.json({ 'Status': 'Success', 'Message': 'User Mail Already Exists' })
    }

    return NextResponse.json({ 'Status': 'Success', 'Message': 'Mail ID Verified' })

}
