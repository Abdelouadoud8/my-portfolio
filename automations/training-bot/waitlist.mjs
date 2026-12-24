// Admin: show the training waiting list (owner connection through the Neon API, read-only queries).
//   node waitlist.mjs                 counts per training
//   node waitlist.mjs ai-essentials   everyone on that training's list (oldest first)
//   node waitlist.mjs ai-essentials --csv > waitlist.csv
// The list holds personal data: keep exports out of the repo (private/ is git-ignored).
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const PROJECT_ID = "young-wildflower-73641515";
const BRANCH_ID = "br-steep-resonance-b1bwn48v";
const ENV_FILE = new URL("../../.env.local", import.meta.url);

const env = Object.fromEntries(
  readFileSync(ENV_FILE, "utf8")
    .split("\n")
    .filter((line) => /^[A-Za-z_][A-Za-z0-9_]*=/.test(line))
    .map((line) => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1).replace(/^["']|["']$/g, "")]),
);
if (!env.NEON_API_KEY) throw new Error("Add NEON_API_KEY to .env.local");

const res = await fetch(
  `https://console.neon.tech/api/v2/projects/${PROJECT_ID}/connection_uri?branch_id=${BRANCH_ID}&database_name=neondb&role_name=neondb_owner`,
  { headers: { Authorization: `Bearer ${env.NEON_API_KEY}` } },
);
const { uri } = await res.json();
if (!uri) throw new Error(`owner connection: HTTP ${res.status}`);
const sql = neon(uri);

const [trainingId, flag] = process.argv.slice(2);
if (!trainingId) {
  const rows = await sql`
    SELECT training_id, count(*)::int AS people, max(created_at) AS latest
    FROM training_bot.waitlist GROUP BY training_id ORDER BY training_id`;
  if (rows.length === 0) console.log("The waiting list is empty.");
  for (const row of rows) console.log(`${row.training_id}: ${row.people} (latest ${row.latest.toISOString()})`);
} else {
  const rows = await sql`
    SELECT id, full_name, email, phone, contact_app, locale, created_at
    FROM training_bot.waitlist WHERE training_id = ${trainingId} ORDER BY created_at`;
  if (flag === "--csv") {
    const cell = (value) => `"${String(value).replace(/"/g, '""')}"`;
    console.log("id,full_name,email,phone,contact_app,locale,created_at");
    for (const r of rows) {
      console.log([r.id, r.full_name, r.email, r.phone, r.contact_app, r.locale, r.created_at.toISOString()].map(cell).join(","));
    }
  } else {
    for (const r of rows) {
      console.log(`#${r.id}  ${r.full_name}  ${r.email}  ${r.contact_app} ${r.phone}  (${r.locale}, ${r.created_at.toISOString().slice(0, 16)})`);
    }
    console.log(`${rows.length} people on the ${trainingId} list`);
  }
}
