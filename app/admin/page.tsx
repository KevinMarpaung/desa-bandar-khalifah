"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useDesa } from "@/lib/desa-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LogOut, Plus, Trash2, Save } from "lucide-react"
import type { DesaData, StrukturDesa, SumberDayaAlam, Agenda } from "@/lib/types"
import { PendudukManager } from "@/components/admin/penduduk-manager"

export default function AdminPage() {
  const { data, updateData, isAdmin, logout } = useDesa()
  const router = useRouter()
  const [editData, setEditData] = useState<DesaData>(data)

  useEffect(() => {
    if (!isAdmin) {
      router.push("/admin/login")
    }
  }, [isAdmin, router])

  useEffect(() => {
    setEditData(data)
  }, [data])

  if (!isAdmin) {
    return null
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const handleSave = () => {
    updateData(editData)
    alert("Data berhasil disimpan!")
  }

  // Struktur functions
  const addStruktur = () => {
    const newStruktur: StrukturDesa = {
      id: Date.now().toString(),
      nama: "",
      jabatan: "",
      foto: "/placeholder.svg?height=200&width=200",
    }
    setEditData({
      ...editData,
      struktur: [...editData.struktur, newStruktur],
    })
  }

  const updateStruktur = (id: string, field: keyof StrukturDesa, value: string) => {
    setEditData({
      ...editData,
      struktur: editData.struktur.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    })
  }

  const deleteStruktur = (id: string) => {
    setEditData({
      ...editData,
      struktur: editData.struktur.filter((item) => item.id !== id),
    })
  }

  // Sumber Daya Alam functions
  const addSumberDayaAlam = () => {
    const newSDA: SumberDayaAlam = {
      id: Date.now().toString(),
      nama: "",
      deskripsi: "",
      kategori: "Kehutanan",
      potensi: "Sedang",
      status: "Aktif Dikelola",
      gambar: "/placeholder.svg?height=300&width=400",
      lokasi: "",
    }
    setEditData({
      ...editData,
      sumberDayaAlam: [...editData.sumberDayaAlam, newSDA],
    })
  }

  const updateSumberDayaAlam = (id: string, field: keyof SumberDayaAlam, value: string | string[]) => {
    setEditData({
      ...editData,
      sumberDayaAlam: editData.sumberDayaAlam.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    })
  }

  const deleteSumberDayaAlam = (id: string) => {
    setEditData({
      ...editData,
      sumberDayaAlam: editData.sumberDayaAlam.filter((item) => item.id !== id),
    })
  }

  // Agenda functions
  const addAgenda = () => {
    const newAgenda: Agenda = {
      id: Date.now().toString(),
      judul: "",
      deskripsi: "",
      tanggal: new Date().toISOString().split("T")[0],
      waktu: "09:00 - 12:00 WIB",
      lokasi: "",
      kategori: "Rapat",
      penyelenggara: "Pemerintah Desa",
      status: "akan-datang",
      gambar: "/placeholder.svg?height=300&width=500",
      peserta: "",
      kontak: "",
    }
    setEditData({
      ...editData,
      agenda: [...editData.agenda, newAgenda],
    })
  }

  const updateAgenda = (id: string, field: keyof Agenda, value: string) => {
    setEditData({
      ...editData,
      agenda: editData.agenda.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    })
  }

  const deleteAgenda = (id: string) => {
    setEditData({
      ...editData,
      agenda: editData.agenda.filter((item) => item.id !== id),
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Panel Admin</h1>
              <p className="text-gray-600">Kelola konten website desa</p>
            </div>
            <div className="flex items-center gap-4">
              <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                <Save className="w-4 h-4 mr-2" />
                Simpan Semua
              </Button>
              <Button onClick={handleLogout} variant="outline">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="profil" className="space-y-6">
          <TabsList className="grid w-full grid-cols-9">
            <TabsTrigger value="profil">Profil</TabsTrigger>
            <TabsTrigger value="struktur">Struktur</TabsTrigger>
            <TabsTrigger value="penduduk">Penduduk</TabsTrigger>
            <TabsTrigger value="sda">Sumber Daya Alam</TabsTrigger>
            <TabsTrigger value="agenda">Agenda</TabsTrigger>
            <TabsTrigger value="layanan">Layanan</TabsTrigger>
            <TabsTrigger value="galeri">Galeri</TabsTrigger>
            <TabsTrigger value="kontak">Kontak</TabsTrigger>
          </TabsList>

          {/* Profil Tab */}
          <TabsContent value="profil">
            <Card>
              <CardHeader>
                <CardTitle>Profil Desa</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nama">Nama Desa</Label>
                  <Input
                    id="nama"
                    value={editData.nama}
                    onChange={(e) => setEditData({ ...editData, nama: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deskripsi">Deskripsi</Label>
                  <Textarea
                    id="deskripsi"
                    value={editData.deskripsi}
                    onChange={(e) => setEditData({ ...editData, deskripsi: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="jumlahPenduduk">Jumlah Penduduk</Label>
                  <Input
                    id="jumlahPenduduk"
                    type="number"
                    value={editData.jumlahPenduduk}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        jumlahPenduduk: Number.parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="visi">Visi</Label>
                  <Textarea
                    id="visi"
                    value={editData.visi}
                    onChange={(e) => setEditData({ ...editData, visi: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="misi">Misi (pisahkan dengan enter)</Label>
                  <Textarea
                    id="misi"
                    value={editData.misi.join("\n")}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        misi: e.target.value.split("\n").filter((m) => m.trim()),
                      })
                    }
                    rows={6}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sejarah">Sejarah</Label>
                  <Textarea
                    id="sejarah"
                    value={editData.sejarah}
                    onChange={(e) => setEditData({ ...editData, sejarah: e.target.value })}
                    rows={6}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Struktur Tab */}
          <TabsContent value="struktur">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Struktur Organisasi</CardTitle>
                <Button onClick={addStruktur}>
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Struktur
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {editData.struktur.map((person) => (
                  <div key={person.id} className="border rounded-lg p-4 space-y-4">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">ID: {person.id}</Badge>
                      <Button onClick={() => deleteStruktur(person.id)} variant="destructive" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Nama</Label>
                        <Input
                          value={person.nama}
                          onChange={(e) => updateStruktur(person.id, "nama", e.target.value)}
                          placeholder="Nama lengkap"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Jabatan</Label>
                        <Input
                          value={person.jabatan}
                          onChange={(e) => updateStruktur(person.id, "jabatan", e.target.value)}
                          placeholder="Jabatan"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>URL Foto</Label>
                      <Input
                        value={person.foto}
                        onChange={(e) => updateStruktur(person.id, "foto", e.target.value)}
                        placeholder="URL foto"
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Penduduk Tab */}
          <TabsContent value="penduduk">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Data Penduduk</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <PendudukManager />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sumber Daya Alam Tab */}
          <TabsContent value="sda">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Sumber Daya Alam</CardTitle>
                <Button onClick={addSumberDayaAlam}>
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Sumber Daya Alam
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {editData.sumberDayaAlam.map((sda) => (
                  <div key={sda.id} className="border rounded-lg p-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">ID: {sda.id}</Badge>
                      <Button onClick={() => deleteSumberDayaAlam(sda.id)} variant="destructive" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Nama Sumber Daya</Label>
                        <Input
                          value={sda.nama}
                          onChange={(e) => updateSumberDayaAlam(sda.id, "nama", e.target.value)}
                          placeholder="Nama sumber daya alam"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Lokasi</Label>
                        <Input
                          value={sda.lokasi}
                          onChange={(e) => updateSumberDayaAlam(sda.id, "lokasi", e.target.value)}
                          placeholder="Lokasi sumber daya"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Kategori</Label>
                        <Select
                          value={sda.kategori}
                          onValueChange={(value) => updateSumberDayaAlam(sda.id, "kategori", value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Kehutanan">Kehutanan</SelectItem>
                            <SelectItem value="Sumber Daya Air">Sumber Daya Air</SelectItem>
                            <SelectItem value="Pertanian">Pertanian</SelectItem>
                            <SelectItem value="Konservasi">Konservasi</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Potensi</Label>
                        <Select
                          value={sda.potensi}
                          onValueChange={(value) => updateSumberDayaAlam(sda.id, "potensi", value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Sangat Tinggi">Sangat Tinggi</SelectItem>
                            <SelectItem value="Tinggi">Tinggi</SelectItem>
                            <SelectItem value="Sedang">Sedang</SelectItem>
                            <SelectItem value="Rendah">Rendah</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Status</Label>
                        <Select
                          value={sda.status}
                          onValueChange={(value) => updateSumberDayaAlam(sda.id, "status", value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Aktif Dikelola">Aktif Dikelola</SelectItem>
                            <SelectItem value="Terjaga Baik">Terjaga Baik</SelectItem>
                            <SelectItem value="Produktif">Produktif</SelectItem>
                            <SelectItem value="Dilindungi">Dilindungi</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Deskripsi</Label>
                      <Textarea
                        value={sda.deskripsi}
                        onChange={(e) => updateSumberDayaAlam(sda.id, "deskripsi", e.target.value)}
                        placeholder="Deskripsi sumber daya alam"
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>URL Gambar</Label>
                      <Input
                        value={sda.gambar}
                        onChange={(e) => updateSumberDayaAlam(sda.id, "gambar", e.target.value)}
                        placeholder="URL gambar"
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Berita Tab */}

          {/* Agenda Tab */}
          <TabsContent value="agenda">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Agenda Kegiatan</CardTitle>
                <Button onClick={addAgenda}>
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Agenda
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {editData.agenda.map((agenda) => (
                  <div key={agenda.id} className="border rounded-lg p-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">ID: {agenda.id}</Badge>
                      <Button onClick={() => deleteAgenda(agenda.id)} variant="destructive" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Judul Agenda</Label>
                        <Input
                          value={agenda.judul}
                          onChange={(e) => updateAgenda(agenda.id, "judul", e.target.value)}
                          placeholder="Judul agenda"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Tanggal</Label>
                        <Input
                          type="date"
                          value={agenda.tanggal}
                          onChange={(e) => updateAgenda(agenda.id, "tanggal", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Waktu</Label>
                        <Input
                          value={agenda.waktu}
                          onChange={(e) => updateAgenda(agenda.id, "waktu", e.target.value)}
                          placeholder="09:00 - 12:00 WIB"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Lokasi</Label>
                        <Input
                          value={agenda.lokasi}
                          onChange={(e) => updateAgenda(agenda.id, "lokasi", e.target.value)}
                          placeholder="Lokasi kegiatan"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Kategori</Label>
                        <Select
                          value={agenda.kategori}
                          onValueChange={(value) => updateAgenda(agenda.id, "kategori", value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Rapat">Rapat</SelectItem>
                            <SelectItem value="Budaya">Budaya</SelectItem>
                            <SelectItem value="Pelatihan">Pelatihan</SelectItem>
                            <SelectItem value="Sosial">Sosial</SelectItem>
                            <SelectItem value="Kesehatan">Kesehatan</SelectItem>
                            <SelectItem value="Musyawarah">Musyawarah</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Status</Label>
                        <Select
                          value={agenda.status}
                          onValueChange={(value) => updateAgenda(agenda.id, "status", value as string)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="akan-datang">Akan Datang</SelectItem>
                            <SelectItem value="berlangsung">Berlangsung</SelectItem>
                            <SelectItem value="selesai">Selesai</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Penyelenggara</Label>
                        <Input
                          value={agenda.penyelenggara}
                          onChange={(e) => updateAgenda(agenda.id, "penyelenggara", e.target.value)}
                          placeholder="Penyelenggara"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Deskripsi</Label>
                      <Textarea
                        value={agenda.deskripsi}
                        onChange={(e) => updateAgenda(agenda.id, "deskripsi", e.target.value)}
                        placeholder="Deskripsi agenda"
                        rows={3}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Target Peserta</Label>
                        <Input
                          value={agenda.peserta || ""}
                          onChange={(e) => updateAgenda(agenda.id, "peserta", e.target.value)}
                          placeholder="Target peserta"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Kontak</Label>
                        <Input
                          value={agenda.kontak || ""}
                          onChange={(e) => updateAgenda(agenda.id, "kontak", e.target.value)}
                          placeholder="Kontak informasi"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>URL Gambar</Label>
                      <Input
                        value={agenda.gambar}
                        onChange={(e) => updateAgenda(agenda.id, "gambar", e.target.value)}
                        placeholder="URL gambar"
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Layanan Tab */}
          <TabsContent value="layanan">
            <Card>
              <CardHeader>
                <CardTitle>Layanan Desa</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Kelola layanan yang tersedia di desa</p>
                <div className="space-y-4">
                  {editData.layanan.map((layanan, index) => (
                    <div key={layanan.id} className="border rounded-lg p-4 space-y-4">
                      <div className="flex justify-between items-center">
                        <Badge variant="outline">Layanan {index + 1}</Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Nama Layanan</Label>
                          <Input
                            value={layanan.nama}
                            onChange={(e) => {
                              const newLayanan = [...editData.layanan]
                              newLayanan[index] = {
                                ...layanan,
                                nama: e.target.value,
                              }
                              setEditData({ ...editData, layanan: newLayanan })
                            }}
                            placeholder="Nama layanan"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Icon</Label>
                          <Input
                            value={layanan.icon}
                            onChange={(e) => {
                              const newLayanan = [...editData.layanan]
                              newLayanan[index] = {
                                ...layanan,
                                icon: e.target.value,
                              }
                              setEditData({ ...editData, layanan: newLayanan })
                            }}
                            placeholder="FileText, Briefcase, Users, Home"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Deskripsi</Label>
                        <Textarea
                          value={layanan.deskripsi}
                          onChange={(e) => {
                            const newLayanan = [...editData.layanan]
                            newLayanan[index] = {
                              ...layanan,
                              deskripsi: e.target.value,
                            }
                            setEditData({ ...editData, layanan: newLayanan })
                          }}
                          placeholder="Deskripsi layanan"
                          rows={3}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Persyaratan (pisahkan dengan enter)</Label>
                        <Textarea
                          value={layanan.persyaratan.join("\n")}
                          onChange={(e) => {
                            const newLayanan = [...editData.layanan]
                            newLayanan[index] = {
                              ...layanan,
                              persyaratan: e.target.value.split("\n").filter((p) => p.trim()),
                            }
                            setEditData({ ...editData, layanan: newLayanan })
                          }}
                          placeholder="Persyaratan layanan"
                          rows={4}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Galeri Tab */}
          <TabsContent value="galeri">
            <Card>
              <CardHeader>
                <CardTitle>Galeri Desa</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Kelola galeri foto desa</p>
                <div className="space-y-4">
                  {editData.galeri.map((item, index) => (
                    <div key={item.id} className="border rounded-lg p-4 space-y-4">
                      <div className="flex justify-between items-center">
                        <Badge variant="outline">Foto {index + 1}</Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Judul</Label>
                          <Input
                            value={item.judul}
                            onChange={(e) => {
                              const newGaleri = [...editData.galeri]
                              newGaleri[index] = {
                                ...item,
                                judul: e.target.value,
                              }
                              setEditData({ ...editData, galeri: newGaleri })
                            }}
                            placeholder="Judul foto"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Kategori</Label>
                          <Input
                            value={item.kategori}
                            onChange={(e) => {
                              const newGaleri = [...editData.galeri]
                              newGaleri[index] = {
                                ...item,
                                kategori: e.target.value,
                              }
                              setEditData({ ...editData, galeri: newGaleri })
                            }}
                            placeholder="Kategori foto"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>URL Gambar</Label>
                        <Input
                          value={item.gambar}
                          onChange={(e) => {
                            const newGaleri = [...editData.galeri]
                            newGaleri[index] = {
                              ...item,
                              gambar: e.target.value,
                            }
                            setEditData({ ...editData, galeri: newGaleri })
                          }}
                          placeholder="URL gambar"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Kontak Tab */}
          <TabsContent value="kontak">
            <Card>
              <CardHeader>
                <CardTitle>Informasi Kontak</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="alamat">Alamat</Label>
                  <Textarea
                    id="alamat"
                    value={editData.kontak.alamat}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        kontak: { ...editData.kontak, alamat: e.target.value },
                      })
                    }
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telepon">Telepon</Label>
                  <Input
                    id="telepon"
                    value={editData.kontak.telepon}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        kontak: { ...editData.kontak, telepon: e.target.value },
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={editData.kontak.email}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        kontak: { ...editData.kontak, email: e.target.value },
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={editData.kontak.website}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        kontak: { ...editData.kontak, website: e.target.value },
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
