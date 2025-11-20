import mongoose, { Schema } from "mongoose";

const ResetPasswordSchema = new mongoose.Schema({
    mailId: {
        type: String,
        required: true,
    },
    hashedToken: {
        type: String,
        required: true
    }
}, { timestamps: true });

const ResetPasswordData = mongoose.models.ResetPassword || mongoose.model('ResetPassword', ResetPasswordSchema, 'ResetPasswords');

export default ResetPasswordData