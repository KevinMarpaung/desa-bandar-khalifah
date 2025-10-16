import { type NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/db"

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params
  const { nama, jenisKelamin, umur } = await req.json().catch(() => ({}))

  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 })
  if (!nama && !jenisKelamin && typeof umur !== "number") {
    return NextResponse.json({ error: "Nothing to update" }, { status: 400 })
  }

  const setParts: string[] = []
  const values: any[] = []
  if (nama) {
    setParts.push(`nama = $${values.length + 1}`)
    values.push(nama)
  }
  if (jenisKelamin) {
    if (!["Laki-laki", "Perempuan"].includes(jenisKelamin)) {
      return NextResponse.json({ error: "jenisKelamin must be Laki-laki or Perempuan" }, { status: 400 })
    }
    setParts.push(`jenis_kelamin = $${values.length + 1}`)
    values.push(jenisKelamin)
  }
  if (typeof umur === "number") {
    if (umur < 0) return NextResponse.json({ error: "umur must be >= 0" }, { status: 400 })
    setParts.push(`umur = $${values.length + 1}`)
    values.push(umur)
  }

  const sql = getDb()
  const query = `UPDATE penduduk SET ${setParts.join(", ")} WHERE id = $${values.length + 1}
                 RETURNING id, nama, jenis_kelamin as "jenisKelamin", umur`
  const rows = await sql(query, ...values, id)
  if (!rows.length) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(rows[0])
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 })
  const sql = getDb()
  const rows = await sql`DELETE FROM penduduk WHERE id = ${id} RETURNING id`
  if (!rows.length) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json({ ok: true })
}
