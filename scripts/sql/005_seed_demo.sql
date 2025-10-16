-- Profil & Kontak
INSERT INTO profil_desa (id, nama, deskripsi, visi, sejarah)
VALUES (
  'default',
  'Desa Bandar Khalifah',
  'Desa yang harmonis dengan semangat gotong-royong, menggabungkan kearifan lokal dan kemajuan modern.',
  'Mewujudkan desa mandiri, maju, dan sejahtera berlandaskan kebersamaan.',
  'Desa berdiri sejak 1945 dan terus berkembang melalui partisipasi aktif masyarakat dalam berbagai bidang.'
)
ON CONFLICT (id) DO UPDATE SET
  nama = EXCLUDED.nama,
  deskripsi = EXCLUDED.deskripsi,
  visi = EXCLUDED.visi,
  sejarah = EXCLUDED.sejarah,
  updated_at = now();

DELETE FROM misi_desa;
INSERT INTO misi_desa (id, teks, position) VALUES
  (gen_random_uuid()::text, 'Meningkatkan kualitas infrastruktur desa', 1),
  (gen_random_uuid()::text, 'Mendorong ekonomi kreatif dan UMKM', 2),
  (gen_random_uuid()::text, 'Memperluas akses pendidikan dan kesehatan', 3),
  (gen_random_uuid()::text, 'Menjaga kelestarian lingkungan hidup', 4);

INSERT INTO kontak (id, alamat, telepon, email, website)
VALUES (
  'default',
  'Jl. Raya Desa No. 1, Bandar Khalifah',
  '0821-0000-0000',
  'desa@example.com',
  'https://contoh-desa.id'
)
ON CONFLICT (id) DO UPDATE SET
  alamat = EXCLUDED.alamat,
  telepon = EXCLUDED.telepon,
  email = EXCLUDED.email,
  website = EXCLUDED.website,
  updated_at = now();

-- Struktur
INSERT INTO struktur_desa (id, nama, jabatan, foto) VALUES
  ('1', 'Rahmat Hidayat', 'Kepala Desa', '/placeholder-user.jpg'),
  ('2', 'Siti Aisyah', 'Sekretaris Desa', '/placeholder-user.jpg'),
  ('3', 'Budi Santoso', 'Bendahara', '/placeholder-user.jpg')
ON CONFLICT (id) DO UPDATE SET
  nama = EXCLUDED.nama, jabatan = EXCLUDED.jabatan, foto = EXCLUDED.foto;

-- Penduduk contoh
INSERT INTO penduduk (id, nama, jenis_kelamin, umur, tamatan) VALUES
  ('p1', 'Andi Pratama', 'Laki-laki', 32, 'SMA'),
  ('p2', 'Dewi Lestari', 'Perempuan', 28, 'S1'),
  ('p3', 'Slamet', 'Laki-laki', 65, 'SD'),
  ('p4', 'Sari', 'Perempuan', 14, 'SMP')
ON CONFLICT (id) DO UPDATE SET
  nama = EXCLUDED.nama, jenis_kelamin = EXCLUDED.jenis_kelamin, umur = EXCLUDED.umur, tamatan = EXCLUDED.tamatan;

-- Layanan + persyaratan
INSERT INTO layanan (id, nama, deskripsi, icon) VALUES
  ('l1', 'Pembuatan Surat Keterangan', 'Layanan pembuatan berbagai surat keterangan untuk keperluan administrasi.', 'FileText'),
  ('l2', 'Perizinan Usaha Kecil', 'Bantuan perizinan usaha kecil dan UMKM.', 'Briefcase'),
  ('l3', 'Pelayanan Kependudukan', 'Layanan terkait data kependudukan dan domisili.', 'Home')
ON CONFLICT (id) DO UPDATE SET
  nama = EXCLUDED.nama, deskripsi = EXCLUDED.deskripsi, icon = EXCLUDED.icon;

DELETE FROM layanan_persyaratan WHERE layanan_id IN ('l1','l2','l3');
INSERT INTO layanan_persyaratan (id, layanan_id, isi, position) VALUES
  (gen_random_uuid()::text, 'l1', 'Fotokopi KTP', 1),
  (gen_random_uuid()::text, 'l1', 'Fotokopi KK', 2),
  (gen_random_uuid()::text, 'l2', 'Formulir permohonan', 1),
  (gen_random_uuid()::text, 'l2', 'Dokumen identitas', 2),
  (gen_random_uuid()::text, 'l3', 'KTP/KK asli', 1),
  (gen_random_uuid()::text, 'l3', 'Dokumen pendukung', 2);

-- SDA
INSERT INTO sda (id, nama, deskripsi, kategori, potensi, status, gambar, lokasi) VALUES
  ('sawit', 'Kelapa Sawit', 'Komoditas utama dengan potensi ekonomi tinggi.', 'Perkebunan', 'Tinggi', 'Produktif', '/placeholder.jpg', 'Blok A, Blok B'),
  ('karet', 'Karet', 'Komoditas penyadapan lateks untuk kebutuhan industri.', 'Perkebunan', 'Sedang', 'Aktif Dikelola', '/placeholder.jpg', 'Blok C'),
  ('palawija', 'Palawija', 'Rotasi tanaman pangan: jagung, kedelai, kacang tanah, ubi.', 'Pertanian', 'Tinggi', 'Terjaga Baik', '/placeholder.jpg', 'Lahan Rakyat')
ON CONFLICT (id) DO UPDATE SET
  nama = EXCLUDED.nama, deskripsi = EXCLUDED.deskripsi, kategori = EXCLUDED.kategori,
  potensi = EXCLUDED.potensi, status = EXCLUDED.status, gambar = EXCLUDED.gambar, lokasi = EXCLUDED.lokasi;

-- Agenda
INSERT INTO agenda (id, judul, deskripsi, tanggal, waktu, lokasi, kategori, penyelenggara, status, gambar, peserta, kontak) VALUES
  ('a1', 'Rapat Musyawarah Desa', 'Pembahasan program kerja semester depan.', CURRENT_DATE, '09:00 - 12:00 WIB', 'Aula Kantor Desa', 'Musyawarah', 'Pemerintah Desa', 'akan-datang', '/rapat-desa.jpg', 'Perangkat & Perwakilan RW', '0821-0000-0000')
ON CONFLICT (id) DO UPDATE SET
  judul = EXCLUDED.judul, deskripsi = EXCLUDED.deskripsi, tanggal = EXCLUDED.tanggal, waktu = EXCLUDED.waktu,
  lokasi = EXCLUDED.lokasi, kategori = EXCLUDED.kategori, penyelenggara = EXCLUDED.penyelenggara,
  status = EXCLUDED.status, gambar = EXCLUDED.gambar, peserta = EXCLUDED.peserta, kontak = EXCLUDED.kontak;

-- Berita
INSERT INTO berita (id, judul, konten, tanggal, gambar) VALUES
  ('b1', 'Gotong Royong Perbaikan Jalan', 'Warga desa bergotong royong memperbaiki jalan utama.', NOW(), '/gotong-royong.jpg')
ON CONFLICT (id) DO UPDATE SET
  judul = EXCLUDED.judul, konten = EXCLUDED.konten, tanggal = EXCLUDED.tanggal, gambar = EXCLUDED.gambar;

-- Galeri
INSERT INTO galeri (id, judul, kategori, gambar) VALUES
  ('g1', 'Pemandangan Sawah', 'Alam', '/placeholder.jpg'),
  ('g2', 'Kegiatan Budaya', 'Budaya', '/placeholder.jpg')
ON CONFLICT (id) DO UPDATE SET
  judul = EXCLUDED.judul, kategori = EXCLUDED.kategori, gambar = EXCLUDED.gambar;

-- Kegiatan
INSERT INTO kegiatan (id, judul) VALUES
  ('k1', 'Posyandu'),
  ('k2', 'Kerja Bakti'),
  ('k3', 'Pelatihan UMKM')
ON CONFLICT (id) DO UPDATE SET judul = EXCLUDED.judul;
