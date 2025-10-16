"use client"

import type React from "react"
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import useSWR from "swr"
import type { Agenda, DesaData, GaleriItem, Layanan, SumberDayaAlam } from "./types"

type DesaContextValue = {
  data: DesaData
  updateData: (next: DesaData) => Promise<void>
  isAdmin: boolean
  login: (username: string, password: string) => boolean
  logout: () => void
}

const DesaContext = createContext<DesaContextValue | null>(null)

// Seed minimal demo content to satisfy all pages
const initialData: DesaData = {
  nama: "Desa Bandar Khalifah",
  deskripsi: "Desa yang harmonis dengan semangat gotong-royong, menggabungkan kearifan lokal dan kemajuan modern.",
  jumlahPenduduk: 1234,
  visi: "Mewujudkan desa mandiri, maju, dan sejahtera berlandaskan kebersamaan.",
  misi: [
    "Meningkatkan kualitas infrastruktur desa",
    "Mendorong ekonomi kreatif dan UMKM",
    "Memperluas akses pendidikan dan kesehatan",
    "Menjaga kelestarian lingkungan hidup",
  ],
  sejarah: "Desa berdiri sejak 1945 dan terus berkembang melalui partisipasi aktif masyarakat dalam berbagai bidang.",
  struktur: [
    { id: "1", nama: "Rahmat Hidayat", jabatan: "Kepala Desa", foto: "/placeholder-user.jpg" },
    { id: "2", nama: "Siti Aisyah", jabatan: "Sekretaris Desa", foto: "/placeholder-user.jpg" },
    { id: "3", nama: "Budi Santoso", jabatan: "Bendahara", foto: "/placeholder-user.jpg" },
  ],
  penduduk: [
    { id: "p1", nama: "Andi Pratama", umur: 32, jenisKelamin: "Laki-laki", tamatan: "SMA" },
    { id: "p2", nama: "Dewi Lestari", umur: 28, jenisKelamin: "Perempuan", tamatan: "S1" },
    { id: "p3", nama: "Slamet", umur: 65, jenisKelamin: "Laki-laki", tamatan: "SD" },
    { id: "p4", nama: "Sari", umur: 14, jenisKelamin: "Perempuan", tamatan: "SMP" },
  ],
  layanan: [
    {
      id: "l1",
      nama: "Pembuatan Surat Keterangan",
      deskripsi: "Layanan pembuatan berbagai surat keterangan untuk keperluan administrasi.",
      persyaratan: ["Fotokopi KTP", "Fotokopi KK"],
      icon: "FileText",
    },
    {
      id: "l2",
      nama: "Perizinan Usaha Kecil",
      deskripsi: "Bantuan perizinan usaha kecil dan UMKM.",
      persyaratan: ["Formulir permohonan", "Dokumen identitas"],
      icon: "Briefcase",
    },
    {
      id: "l3",
      nama: "Pelayanan Kependudukan",
      deskripsi: "Layanan terkait data kependudukan dan domisili.",
      persyaratan: ["KTP/KK asli", "Dokumen pendukung"],
      icon: "Home",
    },
  ] as Layanan[],
  sumberDayaAlam: [
    {
      id: "sawit",
      nama: "Kelapa Sawit",
      deskripsi: "Komoditas utama dengan potensi ekonomi tinggi.",
      kategori: "Perkebunan",
      potensi: "Tinggi",
      status: "Produktif",
      gambar: "/placeholder.jpg",
      lokasi: "Blok A, Blok B",
    },
    {
      id: "karet",
      nama: "Karet",
      deskripsi: "Komoditas penyadapan lateks untuk kebutuhan industri.",
      kategori: "Perkebunan",
      potensi: "Sedang",
      status: "Aktif Dikelola",
      gambar: "/placeholder.jpg",
      lokasi: "Blok C",
    },
    {
      id: "palawija",
      nama: "Palawija",
      deskripsi: "Rotasi tanaman pangan: jagung, kedelai, kacang tanah, ubi.",
      kategori: "Pertanian",
      potensi: "Tinggi",
      status: "Terjaga Baik",
      gambar: "/placeholder.jpg",
      lokasi: "Lahan Rakyat",
    },
  ] as SumberDayaAlam[],
  agenda: [
    {
      id: "a1",
      judul: "Rapat Musyawarah Desa",
      deskripsi: "Pembahasan program kerja semester depan.",
      tanggal: new Date().toISOString().slice(0, 10),
      waktu: "09:00 - 12:00 WIB",
      lokasi: "Aula Kantor Desa",
      kategori: "Musyawarah",
      penyelenggara: "Pemerintah Desa",
      status: "akan-datang",
      gambar: "/rapat-desa.jpg",
      peserta: "Perangkat & Perwakilan RW",
      kontak: "0821-0000-0000",
    },
  ] as Agenda[],
  berita: [
    {
      id: "b1",
      judul: "Gotong Royong Perbaikan Jalan",
      konten: "Warga desa bergotong royong memperbaiki jalan utama.",
      tanggal: new Date().toISOString(),
      gambar: "/gotong-royong.jpg",
    },
  ],
  galeri: [
    { id: "g1", judul: "Pemandangan Sawah", kategori: "Alam", gambar: "/placeholder.jpg" },
    { id: "g2", judul: "Kegiatan Budaya", kategori: "Budaya", gambar: "/placeholder.jpg" },
  ] as GaleriItem[],
  kegiatan: [
    { id: "k1", judul: "Posyandu" },
    { id: "k2", judul: "Kerja Bakti" },
    { id: "k3", judul: "Pelatihan UMKM" },
  ],
  kontak: {
    alamat: "Jl. Raya Desa No. 1, Bandar Khalifah",
    telepon: "0821-0000-0000",
    email: "desa@example.com",
    website: "https://contoh-desa.id",
  },
}

export function DesaProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<DesaData>(initialData)
  const [isAdmin, setIsAdmin] = useState(false)

  const fetcher = (u: string) => fetch(u).then((r) => r.json())
  const { data: remote } = useSWR<DesaData>("/api/public/data", fetcher)

  useEffect(() => {
    if (remote) setData(remote)
  }, [remote])

  // Persist basic admin flag on client
  useEffect(() => {
    if (typeof window !== "undefined") {
      const flag = window.localStorage.getItem("desa:isAdmin")
      if (flag === "true") setIsAdmin(true)
    }
  }, [])

  const login = (username: string, password: string) => {
    const ok = username === "admin" && password === "123"
    setIsAdmin(ok)
    if (typeof window !== "undefined") {
      window.localStorage.setItem("desa:isAdmin", ok ? "true" : "false")
    }
    return ok
  }

  const logout = () => {
    setIsAdmin(false)
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("desa:isAdmin")
    }
  }

  const updateData = async (next: DesaData) => {
    try {
      const res = await fetch("/api/admin/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      })
      if (res.ok) {
        const saved = await res.json().catch(() => null)
        if (saved) setData(saved)
      }
    } catch (_e) {
      // swallow; UI can handle errors separately
    }
  }

  const value = useMemo(
    () => ({
      data,
      updateData,
      isAdmin,
      login,
      logout,
    }),
    [data, isAdmin],
  )

  return <DesaContext.Provider value={value}>{children}</DesaContext.Provider>
}

export function useDesa() {
  const ctx = useContext(DesaContext)
  if (!ctx) {
    throw new Error("useDesa must be used within a DesaProvider")
  }
  return ctx
}
