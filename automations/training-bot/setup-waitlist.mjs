// One-off: create the training waiting list table (training_bot.waitlist, Frankfurt neondb) and the website's
// least-privilege role `waitlist_web`, then save WAITLIST_DATABASE_URL to .env.local (put the same value on Vercel).
// The role can only INSERT into that one table: it cannot read the list back, change or delete rows, or touch the
// bot's tables, so a leaked website env var exposes nothing. Safe to run again (IF NOT EXISTS; an existing role
// only gets a new password, so update Vercel after a re-run).
// Also sets statement_timeout 5s on the role. Needs NEON_API_KEY in .env.local. Never prints secrets.
import { readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { neon } from "@neondatabase/serverless";

const PROJECT_ID = "young-wildflower-73641515";
const BRANCH_ID = "br-steep-resonance-b1bwn48v";
const DATABASE = "neondb";
const OWNER = "neondb_owner";
const ROLE = "waitlist_web";
const ENV_FILE = new URL("../../.env.local", import.meta.url);
const API = `https://console.neon.tech/api/v2/projects/${PROJECT_ID}`;

const env = Object.fromEntries(
  readFileSync(ENV_FILE, "utf8")
    .split("\n")
    .filter((line) => /^[A-Za-z_][A-Za-z0-9_]*=/.test(line))
    .map((line) => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1).replace(/^["']|["']$/g, "")]),
);
if (!env.NEON_API_KEY) throw new Error("Add NEON_API_KEY to .env.local");

async function neonApi(path, init = {}) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${env.NEON_API_KEY}`, "Content-Type": "application/json", ...init.headers },
  });
  const body = await res.json().catch(() => ({}));
  return { status: res.status, body };
}

function setEnv(key, value) {
  const text = readFileSync(ENV_FILE, "utf8");
  const line = `${key}=${value}`;
  const next = new RegExp(`^${key}=.*$`, "m").test(text)
    ? text.replace(new RegExp(`^${key}=.*$`, "m"), line)
    : `${text.replace(/\n?$/, "\n")}${line}\n`;
  writeFileSync(ENV_FILE, next);
}

const owner = await neonApi(`/connection_uri?branch_id=${BRANCH_ID}&database_name=${DATABASE}&role_name=${OWNER}`);
if (!owner.body.uri) throw new Error(`owner connection: HTTP ${owner.status} ${owner.body.message ?? ""}`);
const ownerSql = neon(owner.body.uri);

// Table: one row per person and training (same email twice = ignored by the unique index, no error shown)
for (const statement of [
  `CREATE SCHEMA IF NOT EXISTS training_bot`,
  `CREATE TABLE IF NOT EXISTS training_bot.waitlist (
     id           bigserial PRIMARY KEY,
     training_id  text NOT NULL CHECK (length(training_id) <= 60),
     full_name    text NOT NULL CHECK (length(full_name) BETWEEN 2 AND 100),
     email        text NOT NULL CHECK (length(email) <= 254),
     phone        text NOT NULL CHECK (length(phone) <= 20),
     contact_app  text NOT NULL CHECK (contact_app IN ('whatsapp', 'telegram')),
     locale       text NOT NULL CHECK (locale IN ('ar', 'en', 'fr')),
     created_at   timestamptz NOT NULL DEFAULT now(),
     notified_at  timestamptz
   )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS waitlist_training_email ON training_bot.waitlist (training_id, lower(email))`,
]) {
  await ownerSql.query(statement);
}
console.log("table training_bot.waitlist: ready");

// Role created with SQL, not the Neon API: API-created roles are members of neon_superuser, which can read and
// change every table (checked 2026-12-24), so grants alone would not limit them. Re-runs set a new password.
const password = randomBytes(24).toString("base64url");
const exists = await ownerSql.query(`SELECT 1 FROM pg_roles WHERE rolname = $1`, [ROLE]);
await ownerSql.query(
  `${exists.length ? "ALTER" : "CREATE"} ROLE ${ROLE} LOGIN NOINHERIT NOCREATEDB NOCREATEROLE PASSWORD '${password}'`,
);
const membership = await ownerSql.query(
  `SELECT g.rolname FROM pg_auth_members m JOIN pg_roles g ON g.oid = m.roleid JOIN pg_roles r ON r.oid = m.member WHERE r.rolname = $1`,
  [ROLE],
);
if (membership.length) throw new Error(`${ROLE} is a member of ${membership.map((m) => m.rolname)}: remove it first`);
console.log(`role ${ROLE}: ready (no role memberships)`);

// Least privilege: INSERT into these columns of the waitlist only (ON CONFLICT DO NOTHING needs nothing more)
for (const statement of [
  `REVOKE ALL ON ALL TABLES IN SCHEMA training_bot FROM ${ROLE}`,
  `REVOKE CREATE ON SCHEMA public FROM ${ROLE}`,
  `GRANT USAGE ON SCHEMA training_bot TO ${ROLE}`,
  `GRANT INSERT (training_id, full_name, email, phone, contact_app, locale) ON training_bot.waitlist TO ${ROLE}`,
  `GRANT USAGE ON SEQUENCE training_bot.waitlist_id_seq TO ${ROLE}`,
  `ALTER ROLE ${ROLE} SET statement_timeout = '5s'`,
]) {
  await ownerSql.query(statement);
}
console.log("grants: INSERT on training_bot.waitlist only");

const url = new URL(owner.body.uri);
url.username = ROLE;
url.password = password;
// Direct host, not the PgBouncer pooler: the website uses Neon's HTTP driver (no pool needed), and the pooler kept a
// stale session for the re-created role ("invalid role OID") during setup
url.hostname = url.hostname.replace("-pooler", "");
setEnv("WAITLIST_DATABASE_URL", url.toString());
console.log("saved WAITLIST_DATABASE_URL to .env.local");
