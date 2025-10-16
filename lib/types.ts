export type StrukturDesa = {
  id: string
  nama: string
  jabatan: string
  foto: string
}

export type Penduduk = {
  id: string
  nama: string
  umur: number
  jenisKelamin: "Laki-laki" | "Perempuan"
  tamatan: string
}

export type Layanan = {
  id: string
  nama: string
  deskripsi: string
  persyaratan: string[]
  icon: "FileText" | "Briefcase" | "Users" | "Home"
}

export type SumberDayaAlam = {
  id: string
  nama: string
  deskripsi: string
  kategori: string
  potensi: string
  status: string
  gambar?: string
  lokasi: string
}

export type Agenda = {
  id: string
  judul: string
  deskripsi: string
  tanggal: string // YYYY-MM-DD
  waktu: string
  lokasi: string
  kategori: "Rapat" | "Budaya" | "Pelatihan" | "Sosial" | "Kesehatan" | "Musyawarah"
  penyelenggara: string
  status: "akan-datang" | "berlangsung" | "selesai"
  gambar?: string
  peserta?: string
  kontak?: string
}

export type Berita = {
  id: string
  judul: string
  konten: string
  tanggal: string
  gambar?: string
}

export type GaleriItem = {
  id: string
  judul: string
  kategori: string
  gambar: string
}

export type Kontak = {
  alamat: string
  telepon: string
  email: string
  website: string
}

export type DesaData = {
  nama: string
  deskripsi: string
  jumlahPenduduk: number
  visi: string
  misi: string[]
  sejarah: string

  struktur: StrukturDesa[]
  penduduk: Penduduk[]

  layanan: Layanan[]
  sumberDayaAlam: SumberDayaAlam[]
  agenda: Agenda[]
  berita: Berita[]
  galeri: GaleriItem[]
  kegiatan: { id: string; judul: string }[]

  kontak: Kontak
}
