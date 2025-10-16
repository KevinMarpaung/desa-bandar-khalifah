import { type NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/db"

export async function GET() {
  const sql = getDb()
  const rows = await sql<
    { id: string; nama: string; jenisKelamin: "Laki-laki" | "Perempuan"; umur: number }[]
  >`SELECT id, nama, jenis_kelamin as "jenisKelamin", umur FROM penduduk ORDER BY created_at DESC`
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const { nama, jenisKelamin, umur } = await req.json().catch(() => ({}))
  if (!nama || !jenisKelamin || typeof umur !== "number") {
    return NextResponse.json({ error: "nama, jenisKelamin, and umur are required" }, { status: 400 })
  }
  if (!["Laki-laki", "Perempuan"].includes(jenisKelamin)) {
    return NextResponse.json({ error: "jenisKelamin must be Laki-laki or Perempuan" }, { status: 400 })
  }
  if (umur < 0) {
    return NextResponse.json({ error: "umur must be >= 0" }, { status: 400 })
  }

  const sql = getDb()
  const rows = await sql<
    { id: string; nama: string; jenisKelamin: "Laki-laki" | "Perempuan"; umur: number }[]
  >`INSERT INTO penduduk (nama, jenis_kelamin, umur)
    VALUES (${nama}, ${jenisKelamin}, ${umur})
    RETURNING id, nama, jenis_kelamin as "jenisKelamin", umur`
  return NextResponse.json(rows[0], { status: 201 })
}
