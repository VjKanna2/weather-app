import { NextResponse } from "next/server"
import bcrypt from 'bcryptjs';
import { getToken, refreshToken, REFRESH_TOKEN, TOKEN, verifyResetToken } from "@/lib/auth/TokenAuth";
import UserData from "@/lib/database/Models/UserSchema";
import ResetPasswordData from "@/lib/database/Models/ResetPass";
import { decrypt } from "@/lib/auth/security";

export const POST = async (request) => {

    const { data, text } = await request.json();
    const { token, newPass } = decrypt(data, text);

    // Payload Token Validation
    const isValidToken = await verifyResetToken(token);
    if (!isValidToken) return NextResponse.json({ 'Status': 'Fail', 'Message': 'Token Expired' }, { status: 401 });

    const passwordData = await ResetPasswordData.findOne({ mailId: isValidToken.mailId})
    const isSameToken = await bcrypt.compare(token, passwordData.hashedToken);
    if (!isSameToken) return NextResponse.json({ 'Status': 'Fail', 'Message': 'Token Mismatch' }, { status: 401 });

    // Password Update
    const hashedPass = await bcrypt.hash(newPass, 10);
    await UserData.findByIdAndUpdate(isValidToken.id, { $set: { password: hashedPass, passwordResetOn: new Date() } });

    // Delete Data From Password Schema
    await passwordData.deleteOne();

    // Response
    const response = NextResponse.json({ 'Status': 'Success', 'Message': 'Password Updated' }, { status: 200 });

    const user = await UserData.findById(isValidToken.id);
    const accessToken = await getToken(user);
    const refresh = await refreshToken(user);

    response.cookies.set(TOKEN, accessToken, {
        httpOnly: true,
        path: '/',
        sameSite: 'strict',
        maxAge: 1 * 24 * 60 * 60 * 1000   // 1 day
    });

    response.cookies.set(REFRESH_TOKEN, refresh, {
        httpOnly: true,
        path: '/',
        sameSite: 'strict',
        maxAge: 2 * 24 * 60 * 60 * 1000   // 2 day
    });

    return response;
}