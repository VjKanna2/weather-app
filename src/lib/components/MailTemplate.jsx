import React from 'react'

export function MailTemplate({ name, link }) {
    return (
        <div style={{ width: '100%', padding: '8px 12px' }}>
            <h2>Hello, {name}!</h2>
            <div style={{ marginTop: '16px' }}>
                <p style={{
                    textAlign: 'justify',
                    textIndent: '20px',
                    lineHeight: '1.6',
                    fontSize: '14px',
                    marginBottom: '24px',
                }}>
                    You recently requested to reset your account password. If this request was made by you, please click the link below to create a new password. For security reasons, your password can only be changed once during a 90-day period, and the reset link will expire shortly. If you did not request this change, please ignore this message and your current password will remain valid.
                </p>
                <a
                    href={link}
                    target="_blank"
                    // rel="noopener noreferrer"
                    style={{
                        display: 'inline-block',
                        padding: '12px 24px',
                        backgroundColor: '#16a34a',
                        color: '#ffffff',
                        textDecoration: 'none',
                        borderRadius: '6px',
                        fontWeight: 600,
                        fontSize: '14px',
                    }}
                >
                    Reset Password
                </a>
            </div>
        </div>
    )
}
