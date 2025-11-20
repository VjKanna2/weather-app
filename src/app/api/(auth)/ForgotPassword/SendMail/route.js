import { decrypt } from "@/lib/auth/security";
import { createResetToken } from "@/lib/auth/TokenAuth";
import { MailTemplate } from "@/lib/components/MailTemplate";
import { ConnectDB } from "@/lib/database/ConnectDB";
import ResetPasswordData from "@/lib/database/Models/ResetPass";
import UserData from "@/lib/database/Models/UserSchema";
import { NextResponse } from "next/server"
import { Resend } from "resend";
import bcrypt from 'bcryptjs';

const resend = new Resend(process.env.MAIL_KEY);
const url = process.env.RESET_PASS_URL;

export const POST = async (request) => {

    const { data, text } = await request.json();
    const { mailId } = await decrypt(data, text);

    await ConnectDB();

    const userData = await UserData.findOne({ mailId: mailId });

    if (!userData) {
        return NextResponse.json({ "Status": "Success", "Message": "User Doesn't Exists" }, { status: 200 });
    }

    if (userData.passwordResetOn != null) {
        const ms = new Date() - userData.passwordResetOn;
        const days = Math.floor(ms / (1000 * 60 * 60 * 24));
        if (days < 90) {
            return NextResponse.json({
                "Status": "Fail",
                "Message": `Can not Change Password Now. Last Changed on ${new Date(userData.passwordResetOn).toLocaleDateString("en-GB")}. Password Can be Changed Once in 90 Days`
            }, { status: 200 });
        }
    }

    const token = await createResetToken(userData);

    const hashedToken = await bcrypt.hash(token, 10);

    const res = await ResetPasswordData.create({
        mailId: userData.mailId,
        hashedToken: hashedToken
    });

    try {
        const pageUrl = `${url}/${token}`;

        console.log('Page Url :', pageUrl);
        const response = await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: [mailId],
            subject: 'Password Reset',
            react: MailTemplate({ name: userData.name, link: pageUrl }),
        });

        return NextResponse.json({ "Status": "Success", "Message": "Mail Sent", "Data": response }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ "Status": "Error", "Message": error.message }, { status: 500 });
    }
}
