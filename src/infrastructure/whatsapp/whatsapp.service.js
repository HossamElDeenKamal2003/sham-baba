const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

// ----------------------
// WhatsApp CLIENT
// ----------------------
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true },
});

client.on("qr", qr => {
  console.log("SCAN THIS QR TO LOGIN:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("WhatsApp client is ready! ✓");
});

client.initialize();
class OtpEntity {
  constructor(phone, otpCode, expiresAt) {
    this.phone = phone;
    this.otp = otpCode;
    this.expiresAt = expiresAt;
  }
}
class WhatsAppService {
  async sendWhatsAppMessage(phone, message) {
    const formatted = `${phone}@c.us`;
    return client.sendMessage(formatted, message);
  }

  getOtpEntity(phone, otp, expiresAt) {
    return new OtpEntity(phone, otp, expiresAt);
  }
}

module.exports = new WhatsAppService();
