BEGIN;

-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto"; -- for gen_random_uuid()

-- Enums
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'jenis_kelamin_enum') THEN
    CREATE TYPE jenis_kelamin_enum AS ENUM ('Laki-laki', 'Perempuan');
  END IF;
END$$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'status_agenda_enum') THEN
    CREATE TYPE status_agenda_enum AS ENUM ('akan-datang', 'berlangsung', 'selesai');
  END IF;
END$$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'potensi_enum') THEN
    CREATE TYPE potensi_enum AS ENUM ('Sangat Tinggi', 'Tinggi', 'Sedang', 'Rendah');
  END IF;
END$$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'status_sda_enum') THEN
    CREATE TYPE status_sda_enum AS ENUM ('Aktif Dikelola', 'Terjaga Baik', 'Produktif', 'Dilindungi');
  END IF;
END$$;

-- Tabel profil desa (satu baris aktif)
CREATE TABLE IF NOT EXISTS desa_profil (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama              text NOT NULL,
  deskripsi         text,
  jumlah_penduduk   integer NOT NULL DEFAULT 0 CHECK (jumlah_penduduk >= 0),
  visi              text,
  sejarah           text,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now()
);

-- Tabel misi (list/array misi)
CREATE TABLE IF NOT EXISTS desa_misi (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profil_id   uuid NOT NULL REFERENCES desa_profil(id) ON DELETE CASCADE,
  teks        text NOT NULL,
  urutan      integer NOT NULL DEFAULT 1,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Tabel kontak (terkait profil)
CREATE TABLE IF NOT EXISTS kontak (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profil_id   uuid NOT NULL REFERENCES desa_profil(id) ON DELETE CASCADE,
  alamat      text,
  telepon     text,
  email       text,
  website     text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Struktur organisasi
CREATE TABLE IF NOT EXISTS struktur_desa (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama        text NOT NULL,
  jabatan     text NOT NULL,
  foto        text,
  urutan      integer NOT NULL DEFAULT 1,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Penduduk (dipakai oleh API /api/penduduk)
CREATE TABLE IF NOT EXISTS penduduk (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama           text NOT NULL,
  jenis_kelamin  jenis_kelamin_enum NOT NULL,
  umur           integer NOT NULL CHECK (umur >= 0),
  tamatan        text,
  created_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_penduduk_created_at ON penduduk(created_at DESC);

-- Layanan
CREATE TABLE IF NOT EXISTS layanan (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama        text NOT NULL,
  deskripsi   text,
  icon        text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Persyaratan layanan (one-to-many)
CREATE TABLE IF NOT EXISTS layanan_persyaratan (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  layanan_id   uuid NOT NULL REFERENCES layanan(id) ON DELETE CASCADE,
  syarat       text NOT NULL,
  urutan       integer NOT NULL DEFAULT 1,
  created_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_layanan_persyaratan_layanan ON layanan_persyaratan(layanan_id, urutan);

-- Sumber Daya Alam
CREATE TABLE IF NOT EXISTS sumber_daya_alam (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama        text NOT NULL,
  deskripsi   text,
  kategori    text, -- contoh: Perkebunan, Pertanian, Kehutanan, dst.
  potensi     potensi_enum,
  status      status_sda_enum,
  gambar      text,
  lokasi      text,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_sda_kategori ON sumber_daya_alam(kategori);
CREATE INDEX IF NOT EXISTS idx_sda_status ON sumber_daya_alam(status);

-- Agenda Kegiatan
CREATE TABLE IF NOT EXISTS agenda (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  judul         text NOT NULL,
  deskripsi     text,
  tanggal       date NOT NULL,
  waktu         text,
  lokasi        text,
  kategori      text, -- Rapat, Budaya, Pelatihan, Sosial, Kesehatan, Musyawarah
  penyelenggara text,
  status        status_agenda_enum NOT NULL DEFAULT 'akan-datang',
  gambar        text,
  peserta       text,
  kontak        text,
  created_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_agenda_tanggal_status ON agenda(tanggal, status);

-- Galeri
CREATE TABLE IF NOT EXISTS galeri (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  judul       text NOT NULL,
  kategori    text,
  gambar      text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Berita
CREATE TABLE IF NOT EXISTS berita (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  judul       text NOT NULL,
  konten      text NOT NULL,
  tanggal     timestamptz NOT NULL DEFAULT now(),
  gambar      text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Kegiatan (list sederhana)
CREATE TABLE IF NOT EXISTS kegiatan (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  judul       text NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);

COMMIT;
