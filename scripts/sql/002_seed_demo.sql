BEGIN;

-- Seed profil + misi + kontak
WITH p AS (
  INSERT INTO desa_profil (nama, deskripsi, jumlah_penduduk, visi, sejarah)
  VALUES (
    'Desa Bandar Khalifah',
    'Desa yang harmonis dengan semangat gotong-royong, menggabungkan kearifan lokal dan kemajuan modern.',
    1234,
    'Mewujudkan desa mandiri, maju, dan sejahtera berlandaskan kebersamaan.',
    'Desa berdiri sejak 1945 dan terus berkembang melalui partisipasi aktif masyarakat dalam berbagai bidang.'
  )
  RETURNING id
)
INSERT INTO desa_misi (profil_id, teks, urutan)
SELECT id, m.teks, m.urutan
FROM p
CROSS JOIN (VALUES
  ('Meningkatkan kualitas infrastruktur desa', 1),
  ('Mendorong ekonomi kreatif dan UMKM', 2),
  ('Memperluas akses pendidikan dan kesehatan', 3),
  ('Menjaga kelestarian lingkungan hidup', 4)
) AS m(teks, urutan);

WITH p AS (SELECT id FROM desa_profil LIMIT 1)
INSERT INTO kontak (profil_id, alamat, telepon, email, website)
SELECT id,
       'Jl. Raya Desa No. 1, Bandar Khalifah',
       '0821-0000-0000',
       'desa@example.com',
       'https://contoh-desa.id'
FROM p;

-- Struktur organisasi
INSERT INTO struktur_desa (nama, jabatan, foto, urutan) VALUES
('Rahmat Hidayat', 'Kepala Desa', '/placeholder-user.jpg', 1),
('Siti Aisyah', 'Sekretaris Desa', '/placeholder-user.jpg', 2),
('Budi Santoso', 'Bendahara', '/placeholder-user.jpg', 3);

-- Penduduk
INSERT INTO penduduk (nama, jenis_kelamin, umur, tamatan) VALUES
('Andi Pratama', 'Laki-laki'::jenis_kelamin_enum, 32, 'SMA'),
('Dewi Lestari', 'Perempuan'::jenis_kelamin_enum, 28, 'S1'),
('Slamet', 'Laki-laki'::jenis_kelamin_enum, 65, 'SD'),
('Sari', 'Perempuan'::jenis_kelamin_enum, 14, 'SMP');

-- Layanan + Persyaratan
WITH l AS (
  INSERT INTO layanan (nama, deskripsi, icon) VALUES
  ('Pembuatan Surat Keterangan', 'Layanan pembuatan berbagai surat keterangan untuk keperluan administrasi.', 'FileText'),
  ('Perizinan Usaha Kecil', 'Bantuan perizinan usaha kecil dan UMKM.', 'Briefcase'),
  ('Pelayanan Kependudukan', 'Layanan terkait data kependudukan dan domisili.', 'Home')
  RETURNING id, nama
)
INSERT INTO layanan_persyaratan (layanan_id, syarat, urutan)
SELECT l1.id, s.syarat, s.urutan
FROM l AS l1
JOIN LATERAL (
  SELECT CASE
           WHEN l1.nama = 'Pembuatan Surat Keterangan' THEN 'Fotokopi KTP'
           WHEN l1.nama = 'Perizinan Usaha Kecil' THEN 'Formulir permohonan'
           WHEN l1.nama = 'Pelayanan Kependudukan' THEN 'KTP/KK asli'
         END AS syarat, 1 AS urutan
  UNION ALL
  SELECT CASE
           WHEN l1.nama = 'Pembuatan Surat Keterangan' THEN 'Fotokopi KK'
           WHEN l1.nama = 'Perizinan Usaha Kecil' THEN 'Dokumen identitas'
           WHEN l1.nama = 'Pelayanan Kependudukan' THEN 'Dokumen pendukung'
         END AS syarat, 2 AS urutan
) AS s ON TRUE;

-- Sumber daya alam
INSERT INTO sumber_daya_alam (nama, deskripsi, kategori, potensi, status, gambar, lokasi) VALUES
('Kelapa Sawit', 'Komoditas utama dengan potensi ekonomi tinggi.', 'Perkebunan', 'Tinggi'::potensi_enum, 'Produktif'::status_sda_enum, '/placeholder.jpg', 'Blok A, Blok B'),
('Karet', 'Komoditas penyadapan lateks untuk kebutuhan industri.', 'Perkebunan', 'Sedang'::potensi_enum, 'Aktif Dikelola'::status_sda_enum, '/placeholder.jpg', 'Blok C'),
('Palawija', 'Rotasi tanaman pangan: jagung, kedelai, kacang tanah, ubi.', 'Pertanian', 'Tinggi'::potensi_enum, 'Terjaga Baik'::status_sda_enum, '/placeholder.jpg', 'Lahan Rakyat');

-- Agenda
INSERT INTO agenda (judul, deskripsi, tanggal, waktu, lokasi, kategori, penyelenggara, status, gambar, peserta, kontak) VALUES
('Rapat Musyawarah Desa', 'Pembahasan program kerja semester depan.', CURRENT_DATE, '09:00 - 12:00 WIB', 'Aula Kantor Desa', 'Musyawarah', 'Pemerintah Desa', 'akan-datang'::status_agenda_enum, '/rapat-desa.jpg', 'Perangkat & Perwakilan RW', '0821-0000-0000');

-- Berita
INSERT INTO berita (judul, konten, gambar) VALUES
('Gotong Royong Perbaikan Jalan', 'Warga desa bergotong royong memperbaiki jalan utama.', '/gotong-royong.jpg');

-- Galeri
INSERT INTO galeri (judul, kategori, gambar) VALUES
('Pemandangan Sawah', 'Alam', '/placeholder.jpg'),
('Kegiatan Budaya', 'Budaya', '/placeholder.jpg');

-- Kegiatan
INSERT INTO kegiatan (judul) VALUES
('Posyandu'),
('Kerja Bakti'),
('Pelatihan UMKM');

COMMIT;
