const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

/**
 * Reusable Email Service for Trekko Platform
 * Uses SMTP settings from .env file
 */
class EmailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: parseInt(process.env.SMTP_PORT || '465'),
            secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });

        // Verify connection on startup
        this.transporter.verify((error, success) => {
            if (error) {
                console.warn('⚠️ SMTP Connection Warning:', error.message);
                console.log('Emails will fail until .env SMTP settings are correct.');
            } else {
                console.log('✅ SMTP Server is ready to send emails');
            }
        });
    }

    /**
     * Internal helper to wrap content in a premium HTML template
     */
    _getHtmlTemplate(content) {
        return `
            <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; padding: 0; border: 1px solid #eee; border-radius: 16px; overflow: hidden; background-color: #ffffff;">
                <div style="background-color: #0B3A92; padding: 40px 20px; text-align: center;">
                    <h1 style="color: #ffffff; margin: 0; font-size: 28px; letter-spacing: -1px; text-transform: uppercase;">TREKKO</h1>
                    <p style="color: rgba(255,255,255,0.7); margin: 10px 0 0; font-size: 12px; font-weight: bold; letter-spacing: 2px;">NEPAL ADVENTURE GUIDE</p>
                </div>
                <div style="padding: 40px; color: #333333; line-height: 1.6;">
                    ${content}
                </div>
                <div style="background-color: #f8fafc; padding: 20px; text-align: center; border-t: 1px solid #eee;">
                    <p style="font-size: 12px; color: #999; margin: 0;">&copy; 2026 Trekko Platform. Thamel, Kathmandu, Nepal.</p>
                    <p style="font-size: 10px; color: #bbb; margin: 5px 0 0;">This is an automated message, please do not reply.</p>
                </div>
            </div>
        `;
    }

    /**
     * Send Welcome Email after Signup
     */
    async sendWelcomeEmail(to, username) {
        const html = this._getHtmlTemplate(`
            <h2 style="color: #E94E4E; margin-top: 0;">Welcome to the Himalayas, ${username}!</h2>
            <p>Thank you for joining <strong>Trekko</strong>. Your account has been successfully created.</p>
            <p>You can now start planning your perfect trek, exploring hidden gems, and booking certified guides across Nepal.</p>
            <div style="margin: 30px 0; text-align: center;">
                <a href="http://localhost:5173" style="background-color: #E94E4E; color: white; padding: 12px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px;">Start Your Adventure</a>
            </div>
            <p>If you have any questions, our team is always here to help.</p>
            <p>Namaste,<br>The Trekko Team</p>
        `);

        return this._send(to, '🏔️ Welcome to Trekko!', html);
    }

    /**
     * Send Booking Confirmation
     */
    async sendBookingConfirmation(to, details) {
        const { trekName, staffName, bookingDate, bookingId } = details;
        const html = this._getHtmlTemplate(`
            <h2 style="color: #E94E4E; margin-top: 0;">Expedition Confirmed!</h2>
            <p>Hello Explorer,</p>
            <p>Your booking for <strong>${trekName}</strong> has been successfully confirmed. Get ready for an unforgettable journey!</p>
            <div style="background: #f9f9f9; padding: 20px; border-radius: 12px; margin: 25px 0; border: 1px solid #eee;">
                <h4 style="margin: 0 0 15px; color: #0B3A92; border-bottom: 2px solid #0B3A92; display: inline-block;">Booking Details</h4>
                <p style="margin: 10px 0; font-size: 14px;"><strong>Booking ID:</strong> <span style="color: #E94E4E;">#TRK-${bookingId}</span></p>
                <p style="margin: 10px 0; font-size: 14px;"><strong>Trek:</strong> ${trekName}</p>
                <p style="margin: 10px 0; font-size: 14px;"><strong>Date:</strong> ${bookingDate}</p>
                <p style="margin: 10px 0; font-size: 14px;"><strong>Assigned Specialist:</strong> ${staffName}</p>
            </div>
            <p>Our team will reach out to you shortly with more details regarding your equipment and preparation.</p>
            <p>Stay safe and enjoy the mountains!</p>
        `);

        return this._send(to, `🏔️ Booking Confirmed: ${trekName}`, html);
    }

    /**
     * Send Form Submission Confirmation (e.g. Hidden Gems)
     */
    async sendFormSubmissionEmail(to, itemName) {
        const html = this._getHtmlTemplate(`
            <h2 style="color: #0B3A92; margin-top: 0;">Thank you for contributing!</h2>
            <p>NAMASTE!</p>
            <p>Your submission for <strong>"${itemName}"</strong> has been received and added to our community board.</p>
            <p>Sharing your experiences helps other trekkers discover the true beauty of Nepal beyond the popular trails.</p>
            <p>Keep exploring and keep sharing!</p>
            <p>Regards,<br>Trekko Community Team</p>
        `);

        return this._send(to, `✨ Contribution Received: ${itemName}`, html);
    }

    /**
     * Send Hotel Booking Confirmation
     */
    async sendHotelBookingConfirmation(to, details) {
        const { fullName, location, checkIn, checkOut, guests, type } = details;
        const html = this._getHtmlTemplate(`
            <h2 style="color: #0B3A92; margin-top: 0;">Lodge Booking Requested!</h2>
            <p>Hello ${fullName},</p>
            <p>We have received your request for accommodation at <strong>${location}</strong>. Our logistics team is checking availability and will contact you shortly.</p>
            <div style="background: #f0f7ff; padding: 20px; border-radius: 12px; margin: 25px 0; border: 1px solid #d0e7ff;">
                <h4 style="margin: 0 0 15px; color: #0B3A92; border-bottom: 2px solid #0B3A92; display: inline-block;">Stay Summary</h4>
                <p style="margin: 10px 0; font-size: 14px;"><strong>Location:</strong> ${location}</p>
                <p style="margin: 10px 0; font-size: 14px;"><strong>Type:</strong> ${type}</p>
                <p style="margin: 10px 0; font-size: 14px;"><strong>Dates:</strong> ${checkIn} to ${checkOut}</p>
                <p style="margin: 10px 0; font-size: 14px;"><strong>Guests:</strong> ${guests} person(s)</p>
            </div>
            <p>If you need to make any changes to your request, please reply to this email.</p>
            <p>Namaste,<br>The Trekko Team</p>
        `);

        return this._send(to, `🏨 Lodge Request Received: ${location}`, html);
    }

    /**
     * generic send method
     */
    async _send(to, subject, html) {
        try {
            const info = await this.transporter.sendMail({
                from: process.env.SMTP_FROM || `"Trekko Support" <${process.env.SMTP_USER}>`,
                to,
                subject,
                html
            });
            console.log(`✉️ Email sent to ${to}: ${info.messageId}`);
            return { success: true, messageId: info.messageId };
        } catch (error) {
            console.error('❌ Email Error:', error.message);
            return { success: false, error: error.message };
        }
    }
}

module.exports = new EmailService();
