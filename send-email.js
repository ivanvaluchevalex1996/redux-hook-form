// Из папки проекта выполните:

// cd "c:\Users\МАРУСЯ\Desktop\to-do"
// node --env-file=.env send-email.js
// Если терминал уже открыт в to-do, достаточно:

// node --env-file=.env send-email.js
// Пароли остаются в .env, в код их вносить не нужно. После правок в email.html просто снова запускайте эту команду.

import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const GMAIL = process.env.GMAIL;
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD;
const TO_EMAIL = process.env.TO_EMAIL;

const html = fs.readFileSync(path.join(__dirname, "email.html"), "utf-8");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: GMAIL,
    pass: GMAIL_APP_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

const mailOptions = {
  from: `"To-Do App" <${GMAIL}>`,
  to: TO_EMAIL,
  subject: "Тест верстки письма123",
  html,
};

try {
  await transporter.verify();
  const info = await transporter.sendMail(mailOptions);
  console.log("✅ Письмо отправлено! ID:", info.messageId);
  console.log("📬 Проверьте входящие:", TO_EMAIL);
} catch (err) {
  console.error("❌ Ошибка:", err.message);
}
