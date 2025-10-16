"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { AnimatedSection } from "@/components/animated-section"
import { AnimatedCounter } from "@/components/animated-counter"
import { Users, Search, Filter, User, UserCheck, Baby } from "lucide-react"

export type PendudukRow = {
  id: string
  nama: string
  jenisKelamin: "Laki-laki" | "Perempuan"
  umur: number
}

export default function PendudukClient({ penduduk }: { penduduk: PendudukRow[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGender, setSelectedGender] = useState("Semua")
  const [selectedAge, setSelectedAge] = useState("Semua")

  const genderOptions = ["Semua", "Laki-laki", "Perempuan"]
  const ageOptions = ["Semua", "Anak (0-17)", "Dewasa (18-59)", "Lansia (60+)"]

  const filteredPenduduk = useMemo(() => {
    return (penduduk || []).filter((p) => {
      const matchesSearch = p.nama.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesGender = selectedGender === "Semua" || p.jenisKelamin === selectedGender

      let matchesAge = true
      if (selectedAge !== "Semua") {
        if (selectedAge === "Anak (0-17)") matchesAge = p.umur <= 17
        else if (selectedAge === "Dewasa (18-59)") matchesAge = p.umur >= 18 && p.umur <= 59
        else if (selectedAge === "Lansia (60+)") matchesAge = p.umur >= 60
      }

      return matchesSearch && matchesGender && matchesAge
    })
  }, [penduduk, searchTerm, selectedGender, selectedAge])

  const totalLakiLaki = useMemo(() => (penduduk || []).filter((p) => p.jenisKelamin === "Laki-laki").length, [penduduk])
  const totalPerempuan = useMemo(
    () => (penduduk || []).filter((p) => p.jenisKelamin === "Perempuan").length,
    [penduduk],
  )
  const totalAnak = useMemo(() => (penduduk || []).filter((p) => p.umur <= 17).length, [penduduk])
  const totalLansia = useMemo(() => (penduduk || []).filter((p) => p.umur >= 60).length, [penduduk])

  const getAgeCategory = (umur: number) => {
    if (umur <= 17) return { label: "Anak", color: "bg-blue-100 text-blue-800" }
    if (umur <= 59) return { label: "Dewasa", color: "bg-green-100 text-green-800" }
    return { label: "Lansia", color: "bg-purple-100 text-purple-800" }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <AnimatedSection className="text-center mb-16">
        <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded-full text-sm font-semibold mb-4">
          <Users className="w-4 h-4 mr-2" />
          Data Penduduk
        </div>
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">Data Penduduk</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
          Informasi warga desa: nama, umur, dan jenis kelamin
        </p>
      </AnimatedSection>

      {/* Statistics Overview */}
      <AnimatedSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
        <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
          <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
            <AnimatedCounter end={penduduk?.length || 0} />
          </h3>
          <p className="text-gray-600 dark:text-gray-300 font-medium">Total Penduduk</p>
        </Card>

        <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
            <AnimatedCounter end={totalLakiLaki} />
          </h3>
          <p className="text-gray-600 dark:text-gray-300 font-medium">Laki-laki</p>
        </Card>

        <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20">
          <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <UserCheck className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-pink-600 dark:text-pink-400 mb-1">
            <AnimatedCounter end={totalPerempuan} />
          </h3>
          <p className="text-gray-600 dark:text-gray-300 font-medium">Perempuan</p>
        </Card>

        <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20">
          <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Baby className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">
            <AnimatedCounter end={totalAnak} />
          </h3>
          <p className="text-gray-600 dark:text-gray-300 font-medium">Anak-anak</p>
        </Card>

        <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
          <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Baby className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">
            <AnimatedCounter end={totalLansia} />
          </h3>
          <p className="text-gray-600 dark:text-gray-300 font-medium">Lansia</p>
        </Card>
      </AnimatedSection>

      {/* Search and Filter */}
      <AnimatedSection className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-12">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Cari nama penduduk..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 text-lg"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <select
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700"
              >
                {genderOptions.map((gender) => (
                  <option key={gender} value={gender}>
                    {gender}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={selectedAge}
              onChange={(e) => setSelectedAge(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700"
            >
              {ageOptions.map((age) => (
                <option key={age} value={age}>
                  {age}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-600 dark:text-gray-300">
          Menampilkan <span className="font-semibold">{filteredPenduduk.length}</span> dari{" "}
          <span className="font-semibold">{penduduk?.length || 0}</span> penduduk
        </div>
      </AnimatedSection>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredPenduduk.map((p, index) => {
          const ageCategory = getAgeCategory(p.umur)
          return (
            <AnimatedSection key={p.id} animation="fade-up" delay={index * 50}>
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{p.nama.charAt(0).toUpperCase()}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <Badge className={ageCategory.color}>{ageCategory.label}</Badge>
                      <Badge variant="outline" className="text-xs">
                        {p.jenisKelamin}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {p.nama}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{p.umur}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">Tahun</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">{p.jenisKelamin}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">Jenis Kelamin</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          )
        })}
      </div>

      {filteredPenduduk.length === 0 && (
        <AnimatedSection className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Tidak ada data ditemukan</h3>
          <p className="text-gray-600 dark:text-gray-300">Coba ubah kata kunci pencarian atau filter yang dipilih</p>
        </AnimatedSection>
      )}

      <AnimatedSection className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Data Kependudukan Sederhana</h2>
        <p className="text-xl mb-6 max-w-2xl mx-auto">
          Sistem pencatatan penduduk yang mudah dipahami dengan data nama, umur, dan jenis kelamin
        </p>
      </AnimatedSection>
    </div>
  )
}
