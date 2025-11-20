import { decrypt } from "@/lib/auth/security";
import { verifyRefreshToken } from "@/lib/auth/TokenAuth";
import { NextResponse } from "next/server";

export const POST = async (request) => {

    const { data, text } = await request.json();
    const { token } = decrypt(data, text);

    try {
        // const isValidToken = await verifyRefreshToken(token);
        // if (!isValidToken) {
        //     return NextResponse.json({ "Status": "Fail", "Message": "Session Expired" }, { status: 401 })
        // }
        return NextResponse.json({ "Status": "Success" }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ "Status": "Fail", "Message": "Error In Session" }, { status: 401 })
    }
}