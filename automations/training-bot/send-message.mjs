// Sends a free text message through the bot to ONE registration (plain text, no HTML), e.g. an answer to a
// participant's question. The text is the clipboard (read in UTF-8: a plain `pbpaste` in a terminal without LANG
// turns Arabic into "???"), or stdin when piped:
//
//   node send-message.mjs <registrationId> --test   sends the copied text to the admin only
//   node send-message.mjs <registrationId> --send   sends it to that participant
//
// Nothing is recorded in the database. Reads TELEGRAM_BOT_TOKEN, TELEGRAM_ADMIN_CHAT_ID, TRAINING_BOT_DATABASE_URL
// from .env.local (never printed).
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { neon } from "@neondatabase/serverless";

const env = Object.fromEntries(
  readFileSync(new URL("../../.env.local", import.meta.url), "utf8")
    .split("\n")
    .filter((line) => /^[A-Za-z_][A-Za-z0-9_]*=/.test(line))
    .map((line) => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1).replace(/^["']|["']$/g, "")]),
);
const [regId, mode] = process.argv.slice(2);
if (!Number(regId) || !["--test", "--send"].includes(mode)) {
  console.error("usage: node send-message.mjs <registrationId> --test | --send");
  process.exit(1);
}

const text = (
  process.stdin.isTTY
    ? execFileSync("pbpaste", { env: { ...process.env, LANG: "en_US.UTF-8", LC_ALL: "en_US.UTF-8" }, encoding: "utf8" })
    : readFileSync(0, "utf8")
).trim();
if (!text) throw new Error("nothing to send: copy the message first");
if (/\?{3,}/.test(text)) throw new Error("the text contains \"???\" (lost Arabic letters): copy it again, without pbpaste");

const sql = neon(env.TRAINING_BOT_DATABASE_URL);
const [row] = await sql`SELECT id, tg_user_id, name, session_id FROM training_bot.registrations WHERE id = ${Number(regId)}`;
if (!row) throw new Error(`registration ${regId} not found`);

const chatId = mode === "--test" ? env.TELEGRAM_ADMIN_CHAT_ID : row.tg_user_id;
const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ chat_id: chatId, text }),
});
const json = await res.json();
// Never log the URL: it contains the bot token
if (!json.ok) throw new Error(json.description);
console.log(mode === "--send" ? `sent to #${row.id} ${row.name} (${row.session_id})` : "sent to the admin only");
