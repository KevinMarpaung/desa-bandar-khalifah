import { NextResponse } from "next/server"
import { getDb } from "@/lib/db"
import type { DesaData, Layanan } from "@/lib/types"

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  // Accept either raw DesaData or { data: DesaData }
  const data: DesaData = body.data ?? body

  const sql = getDb()
  try {
    await sql`BEGIN`

    // determine profil id (use existing latest or fixed fallback UUID)
    const profileRow = await sql<{ id: string }[]>`
      SELECT id::text as id
      FROM desa_profil
      ORDER BY updated_at DESC NULLS LAST, created_at DESC
      LIMIT 1
    `
    const PROFILE_FALLBACK_ID = "00000000-0000-0000-0000-000000000001"
    const profileId = profileRow[0]?.id ?? PROFILE_FALLBACK_ID

    // Profil
    await sql`
      INSERT INTO desa_profil (id, nama, deskripsi, visi, sejarah)
      VALUES (${profileId}, ${data.nama}, ${data.deskripsi}, ${data.visi}, ${data.sejarah})
      ON CONFLICT (id) DO UPDATE SET
        nama = EXCLUDED.nama,
        deskripsi = EXCLUDED.deskripsi,
        visi = EXCLUDED.visi,
        sejarah = EXCLUDED.sejarah,
        updated_at = now()
    `

    // Misi: replace for this profil
    await sql`DELETE FROM desa_misi WHERE profil_id = ${profileId}`
    for (let i = 0; i < data.misi.length; i++) {
      await sql`
        INSERT INTO desa_misi (id, teks, urutan, profil_id)
        VALUES (gen_random_uuid()::text, ${data.misi[i]}, ${i + 1}, ${profileId})
      `
    }

    // Struktur: sync (struktur_desa)
    const strukturIds = data.struktur.map((s) => s.id)
    if (strukturIds.length > 0) {
      await sql`DELETE FROM struktur_desa WHERE id NOT IN (${sql(strukturIds)})`
    } else {
      await sql`DELETE FROM struktur_desa`
    }
    for (const s of data.struktur) {
      await sql`
        INSERT INTO struktur_desa (id, nama, jabatan, foto)
        VALUES (${s.id}, ${s.nama}, ${s.jabatan}, ${s.foto})
        ON CONFLICT (id) DO UPDATE SET
          nama = EXCLUDED.nama, jabatan = EXCLUDED.jabatan, foto = EXCLUDED.foto
      `
    }

    // Layanan + persyaratan: sync (syarat, urutan)
    const layananIds = data.layanan.map((l) => l.id)
    if (layananIds.length > 0) {
      await sql`DELETE FROM layanan_persyaratan WHERE layanan_id NOT IN (${sql(layananIds)})`
      await sql`DELETE FROM layanan WHERE id NOT IN (${sql(layananIds)})`
    } else {
      await sql`DELETE FROM layanan_persyaratan`
      await sql`DELETE FROM layanan`
    }
    for (const l of data.layanan as Layanan[]) {
      await sql`
        INSERT INTO layanan (id, nama, deskripsi, icon)
        VALUES (${l.id}, ${l.nama}, ${l.deskripsi}, ${l.icon ?? null})
        ON CONFLICT (id) DO UPDATE SET
          nama = EXCLUDED.nama, deskripsi = EXCLUDED.deskripsi, icon = EXCLUDED.icon
      `
      await sql`DELETE FROM layanan_persyaratan WHERE layanan_id = ${l.id}`
      for (let i = 0; i < (l.persyaratan || []).length; i++) {
        await sql`
          INSERT INTO layanan_persyaratan (id, layanan_id, syarat, urutan)
          VALUES (gen_random_uuid()::text, ${l.id}, ${l.persyaratan[i]}, ${i + 1})
        `
      }
    }

    // SDA: sync to sumber_daya_alam
    const sdaIds = data.sumberDayaAlam.map((x) => x.id)
    if (sdaIds.length > 0) {
      await sql`DELETE FROM sumber_daya_alam WHERE id NOT IN (${sql(sdaIds)})`
    } else {
      await sql`DELETE FROM sumber_daya_alam`
    }
    for (const s of data.sumberDayaAlam) {
      await sql`
        INSERT INTO sumber_daya_alam (id, nama, deskripsi, kategori, potensi, status, gambar, lokasi)
        VALUES (${s.id}, ${s.nama}, ${s.deskripsi}, ${s.kategori}, ${s.potensi}, ${s.status}, ${s.gambar ?? null}, ${s.lokasi})
        ON CONFLICT (id) DO UPDATE SET
          nama = EXCLUDED.nama, deskripsi = EXCLUDED.deskripsi, kategori = EXCLUDED.kategori,
          potensi = EXCLUDED.potensi, status = EXCLUDED.status, gambar = EXCLUDED.gambar, lokasi = EXCLUDED.lokasi
      `
    }

    // Agenda: sync (kategori text, status enum -> let Postgres cast)
    const agendaIds = data.agenda.map((a) => a.id)
    if (agendaIds.length > 0) {
      await sql`DELETE FROM agenda WHERE id NOT IN (${sql(agendaIds)})`
    } else {
      await sql`DELETE FROM agenda`
    }
    for (const a of data.agenda) {
      await sql`
        INSERT INTO agenda (id, judul, deskripsi, tanggal, waktu, lokasi, kategori, penyelenggara, status, gambar, peserta, kontak)
        VALUES (${a.id}, ${a.judul}, ${a.deskripsi}, ${a.tanggal}, ${a.waktu}, ${a.lokasi}, ${a.kategori}, ${a.penyelenggara},
                ${a.status}, ${a.gambar ?? null}, ${a.peserta ?? null}, ${a.kontak ?? null})
        ON CONFLICT (id) DO UPDATE SET
          judul = EXCLUDED.judul, deskripsi = EXCLUDED.deskripsi, tanggal = EXCLUDED.tanggal, waktu = EXCLUDED.waktu,
          lokasi = EXCLUDED.lokasi, kategori = EXCLUDED.kategori, penyelenggara = EXCLUDED.penyelenggara,
          status = EXCLUDED.status, gambar = EXCLUDED.gambar, peserta = EXCLUDED.peserta, kontak = EXCLUDED.kontak
      `
    }

    // Berita
    const beritaIds = data.berita.map((b) => b.id)
    if (beritaIds.length > 0) {
      await sql`DELETE FROM berita WHERE id NOT IN (${sql(beritaIds)})`
    } else {
      await sql`DELETE FROM berita`
    }
    for (const b of data.berita) {
      await sql`
        INSERT INTO berita (id, judul, konten, tanggal, gambar)
        VALUES (${b.id}, ${b.judul}, ${b.konten}, ${b.tanggal}, ${b.gambar ?? null})
        ON CONFLICT (id) DO UPDATE SET
          judul = EXCLUDED.judul, konten = EXCLUDED.konten, tanggal = EXCLUDED.tanggal, gambar = EXCLUDED.gambar
      `
    }

    // Galeri
    const galeriIds = data.galeri.map((g) => g.id)
    if (galeriIds.length > 0) {
      await sql`DELETE FROM galeri WHERE id NOT IN (${sql(galeriIds)})`
    } else {
      await sql`DELETE FROM galeri`
    }
    for (const g of data.galeri) {
      await sql`
        INSERT INTO galeri (id, judul, kategori, gambar)
        VALUES (${g.id}, ${g.judul}, ${g.kategori}, ${g.gambar})
        ON CONFLICT (id) DO UPDATE SET
          judul = EXCLUDED.judul, kategori = EXCLUDED.kategori, gambar = EXCLUDED.gambar
      `
    }

    // Kegiatan
    const kegIds = data.kegiatan.map((k) => k.id)
    if (kegIds.length > 0) {
      await sql`DELETE FROM kegiatan WHERE id NOT IN (${sql(kegIds)})`
    } else {
      await sql`DELETE FROM kegiatan`
    }
    for (const k of data.kegiatan) {
      await sql`
        INSERT INTO kegiatan (id, judul)
        VALUES (${k.id}, ${k.judul})
        ON CONFLICT (id) DO UPDATE SET judul = EXCLUDED.judul
      `
    }

    // Kontak: single row tied to profil
    await sql`DELETE FROM kontak WHERE profil_id = ${profileId}`
    await sql`
      INSERT INTO kontak (id, profil_id, alamat, telepon, email, website)
      VALUES (gen_random_uuid()::text, ${profileId}, ${data.kontak.alamat}, ${data.kontak.telepon}, ${data.kontak.email}, ${data.kontak.website})
    `

    await sql`COMMIT`
  } catch (e) {
    await sql`ROLLBACK`
    return NextResponse.json({ error: "Failed to save", detail: String(e) }, { status: 500 })
  }

  // Return fresh aggregated data
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_VERCEL_URL ? "https://" + process.env.NEXT_PUBLIC_VERCEL_URL : ""}/api/public/data`,
    {
      method: "GET",
    },
  ).catch(() => null)

  if (res && res.ok) {
    const payload = await res.json()
    return NextResponse.json(payload)
  }

  // Fallback to local aggregation by directly reusing the handler
  const fallback = await (await fetch(new URL("/api/public/data", "http://localhost"))).catch(() => null)
  return NextResponse.json({ ok: true })
}
