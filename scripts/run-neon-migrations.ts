import { neon } from "@neondatabase/serverless"
import fs from "node:fs/promises"
import path from "node:path"

const getDbUrl = () => {
  const candidates = [
    process.env.DATABASE_URL,
    process.env.POSTGRES_URL,
    process.env.POSTGRES_PRISMA_URL,
    process.env.POSTGRES_URL_NON_POOLING,
    process.env.POSTGRES_URL_NO_SSL,
  ].filter(Boolean) as string[]
  if (candidates.length === 0) {
    throw new Error("Tidak menemukan DATABASE_URL untuk Neon di environment variables.")
  }
  return candidates[0]
}

async function readSqlFile(filePath: string) {
  const abs = path.resolve(filePath)
  const content = await fs.readFile(abs, "utf8")
  return content
}

function isIgnorableError(e: any) {
  const code = e?.code
  return (
    code === "42P07" || // duplicate_table
    code === "42710" || // duplicate_object
    code === "42701" || // duplicate_column
    code === "23505" || // unique_violation (seed can re-run)
    code === "42P01" // undefined_table (for safe DROP IF EXISTS-less statements)
  )
}

async function runSql(sqlClient: ReturnType<typeof neon>, sqlText: string) {
  const lines = sqlText.split("\n").filter((l) => !l.trim().startsWith("--"))
  const combined = lines.join("\n")
  const statements = combined
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0)

  for (const stmt of statements) {
    if (!stmt) continue
    const preview = stmt.substring(0, 140).replace(/\s+/g, " ")
    console.log("[v0] Running SQL:", preview, "...")
    try {
      await sqlClient(stmt)
    } catch (e: any) {
      if (isIgnorableError(e)) {
        console.warn("[v0] Ignored SQL error:", e.code, "-", e.message)
        continue
      }
      console.error("[v0] SQL error:", e.code, "-", e.message)
      throw e
    }
  }
}

async function main() {
  try {
    const dbUrl = getDbUrl()
    const sqlClient = neon(dbUrl)

    // Jalankan subset default; set RUN_ALL=1 untuk menjalankan semua skrip termasuk 001/002 lama
    const runAll = process.env.RUN_ALL === "1"
    const defaultFiles = [
      "scripts/sql/004_create_admin_tables.sql",
      "scripts/sql/003_fix_penduduk_add_tamatan.sql",
      "scripts/sql/005_seed_demo.sql",
    ]
    const allFiles = ["scripts/sql/001_init.sql", "scripts/sql/002_seed_demo.sql", ...defaultFiles]
    const files = runAll ? allFiles : defaultFiles

    for (const f of files) {
      console.log("[v0] Executing file:", f)
      const sqlText = await readSqlFile(f)
      await runSql(sqlClient, sqlText)
      console.log("[v0] Done:", f)
    }

    console.log("[v0] Semua migrasi selesai tanpa error.")
  } catch (err: any) {
    console.error("[v0] Migration error:", err?.message || err)
    process.exit(1)
  }
}

main()
