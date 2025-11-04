import bcrypt from 'bcryptjs';
import { getToken, REFRESH_TOKEN, refreshToken, TOKEN } from "@/lib/auth/TokenAuth";
import { NextRequest, NextResponse } from "next/server";
import { ConnectDB } from '@/lib/database/ConnectDB';
import UserData from '@/lib/database/Models/UserSchema';
import { decrypt } from '@/lib/auth/security';

export const POST = async (request) => {

    const { data, text } = await request.json();
    const { mailId, password } = decrypt(data, text);

    await ConnectDB();

    const userData = await UserData.findOne({ mailId: mailId });

    if (!userData || !(await bcrypt.compare(password, userData.password))) {
        return NextResponse.json({ 'Status': 'Fail', 'Message': 'Invalid credentials' }, { status: 401 });
    }

    userData.lastVisit = userData.loggedOn || null;
    userData.loggedOn = new Date()
    await userData.save()

    const token = await getToken(userData);
    const refresh = await refreshToken(userData);

    const response = NextResponse.json({ 'Status': 'Success', 'Message': 'Logged In Successfully' }, { status: 200 });

    response.cookies.set(TOKEN, token, {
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

};
