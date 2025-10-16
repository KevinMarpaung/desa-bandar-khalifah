-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enums
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'jenis_kelamin_enum') THEN
    CREATE TYPE jenis_kelamin_enum AS ENUM ('Laki-laki', 'Perempuan');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'agenda_kategori_enum') THEN
    CREATE TYPE agenda_kategori_enum AS ENUM ('Rapat', 'Budaya', 'Pelatihan', 'Sosial', 'Kesehatan', 'Musyawarah');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'agenda_status_enum') THEN
    CREATE TYPE agenda_status_enum AS ENUM ('akan-datang', 'berlangsung', 'selesai');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'layanan_icon_enum') THEN
    CREATE TYPE layanan_icon_enum AS ENUM ('FileText', 'Briefcase', 'Users', 'Home');
  END IF;
END $$;

-- Penduduk
CREATE TABLE IF NOT EXISTS penduduk (
  id text PRIMARY KEY DEFAULT (gen_random_uuid()::text),
  nama text NOT NULL,
  jenis_kelamin jenis_kelamin_enum NOT NULL,
  umur integer NOT NULL CHECK (umur >= 0),
  tamatan text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Profil Desa (singleton via id='default')
CREATE TABLE IF NOT EXISTS profil_desa (
  id text PRIMARY KEY,
  nama text NOT NULL,
  deskripsi text NOT NULL,
  visi text NOT NULL,
  sejarah text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Misi (list)
CREATE TABLE IF NOT EXISTS misi_desa (
  id text PRIMARY KEY DEFAULT (gen_random_uuid()::text),
  teks text NOT NULL,
  position integer NOT NULL DEFAULT 0
);

-- Struktur Organisasi
CREATE TABLE IF NOT EXISTS struktur_desa (
  id text PRIMARY KEY DEFAULT (gen_random_uuid()::text),
  nama text NOT NULL,
  jabatan text NOT NULL,
  foto text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Sumber Daya Alam
CREATE TABLE IF NOT EXISTS sda (
  id text PRIMARY KEY DEFAULT (gen_random_uuid()::text),
  nama text NOT NULL,
  deskripsi text NOT NULL,
  kategori text NOT NULL,
  potensi text NOT NULL,
  status text NOT NULL,
  gambar text,
  lokasi text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Agenda
CREATE TABLE IF NOT EXISTS agenda (
  id text PRIMARY KEY DEFAULT (gen_random_uuid()::text),
  judul text NOT NULL,
  deskripsi text NOT NULL,
  tanggal date NOT NULL,
  waktu text NOT NULL,
  lokasi text NOT NULL,
  kategori agenda_kategori_enum NOT NULL,
  penyelenggara text NOT NULL,
  status agenda_status_enum NOT NULL,
  gambar text,
  peserta text,
  kontak text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Berita
CREATE TABLE IF NOT EXISTS berita (
  id text PRIMARY KEY DEFAULT (gen_random_uuid()::text),
  judul text NOT NULL,
  konten text NOT NULL,
  tanggal timestamptz NOT NULL DEFAULT now(),
  gambar text
);

-- Galeri
CREATE TABLE IF NOT EXISTS galeri (
  id text PRIMARY KEY DEFAULT (gen_random_uuid()::text),
  judul text NOT NULL,
  kategori text NOT NULL,
  gambar text NOT NULL
);

-- Kegiatan (tag/list sederhana)
CREATE TABLE IF NOT EXISTS kegiatan (
  id text PRIMARY KEY DEFAULT (gen_random_uuid()::text),
  judul text NOT NULL
);

-- Layanan + persyaratan (1..N)
CREATE TABLE IF NOT EXISTS layanan (
  id text PRIMARY KEY DEFAULT (gen_random_uuid()::text),
  nama text NOT NULL,
  deskripsi text NOT NULL,
  icon layanan_icon_enum NOT NULL
);

CREATE TABLE IF NOT EXISTS layanan_persyaratan (
  id text PRIMARY KEY DEFAULT (gen_random_uuid()::text),
  layanan_id text NOT NULL REFERENCES layanan(id) ON DELETE CASCADE,
  isi text NOT NULL,
  position integer NOT NULL DEFAULT 0
);

-- Kontak (singleton via id='default')
CREATE TABLE IF NOT EXISTS kontak (
  id text PRIMARY KEY,
  alamat text NOT NULL,
  telepon text NOT NULL,
  email text NOT NULL,
  website text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Helpful indexes
CREATE INDEX IF NOT EXISTS idx_penduduk_created_at ON penduduk (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_struktur_created_at ON struktur_desa (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sda_created_at ON sda (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_agenda_created_at ON agenda (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_layanan_persyaratan_layanan ON layanan_persyaratan (layanan_id, position);
