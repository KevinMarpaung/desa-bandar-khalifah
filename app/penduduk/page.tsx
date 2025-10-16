import { Navbar } from "@/components/navbar"
import { getDb } from "@/lib/db"
import PendudukClient from "@/components/penduduk-client"

type Row = {
  id: string
  nama: string
  jenisKelamin: "Laki-laki" | "Perempuan"
  umur: number
}

async function getPenduduk(): Promise<Row[]> {
  const sql = getDb()
  const rows = await sql<Row[]>`
    select
      id,
      nama,
      jenis_kelamin as "jenisKelamin",
      umur
    from penduduk
    order by created_at desc
  `
  return rows
}

export default async function PendudukPage() {
  let rows: Row[] = []
  try {
    rows = await getPenduduk()
  } catch (err) {
    console.error("[v0] Failed to load penduduk from Neon:", err)
  }

  return (
    <div className="min-h-screen">
      <div className="pb-17">
        <Navbar />
      </div>
      <PendudukClient penduduk={rows} />
    </div>
  )
}
