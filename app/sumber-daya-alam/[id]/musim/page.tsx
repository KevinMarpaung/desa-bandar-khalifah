"use client";

import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarIcon,
  Cloud,
  Sun,
  CloudRain,
  Sprout,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { useState } from "react";

const plantingCalendar = [
  {
    id: "1",
    bulan: "Januari",
    musim: "Hujan",
    tanaman: "Jagung",
    kondisiOptimal: true,
    curahHujan: "250-300mm",
    suhu: "24-28°C",
    aktivitas: ["Persiapan lahan", "Penanaman jagung", "Pemupukan dasar"],
    tips: "Waktu ideal untuk menanam jagung karena curah hujan tinggi",
    icon: "🌽",
    color: "bg-yellow-100 text-yellow-800",
  },
  {
    id: "2",
    bulan: "Februari",
    musim: "Hujan",
    tanaman: "Jagung",
    kondisiOptimal: true,
    curahHujan: "200-250mm",
    suhu: "25-29°C",
    aktivitas: ["Perawatan jagung", "Penyiangan", "Pemupukan susulan"],
    tips: "Lanjutkan perawatan jagung yang ditanam Januari",
    icon: "🌽",
    color: "bg-yellow-100 text-yellow-800",
  },
  {
    id: "3",
    bulan: "Maret",
    musim: "Peralihan",
    tanaman: "Kedelai",
    kondisiOptimal: true,
    curahHujan: "150-200mm",
    suhu: "26-30°C",
    aktivitas: ["Panen jagung", "Persiapan lahan kedelai", "Penanaman kedelai"],
    tips: "Transisi dari jagung ke kedelai, manfaatkan sisa kelembaban",
    icon: "🫘",
    color: "bg-green-100 text-green-800",
  },
  {
    id: "4",
    bulan: "April",
    musim: "Kemarau",
    tanaman: "Kedelai",
    kondisiOptimal: false,
    curahHujan: "100-150mm",
    suhu: "27-31°C",
    aktivitas: ["Perawatan kedelai", "Irigasi tambahan", "Pengendalian hama"],
    tips: "Perlu irigasi tambahan karena curah hujan mulai berkurang",
    icon: "🫘",
    color: "bg-green-100 text-green-800",
  },
  {
    id: "5",
    bulan: "Mei",
    musim: "Kemarau",
    tanaman: "Kacang Tanah",
    kondisiOptimal: false,
    curahHujan: "50-100mm",
    suhu: "28-32°C",
    aktivitas: [
      "Panen kedelai",
      "Penanaman kacang tanah",
      "Mulsa untuk konservasi air",
    ],
    tips: "Gunakan mulsa untuk menjaga kelembaban tanah",
    icon: "🥜",
    color: "bg-orange-100 text-orange-800",
  },
  {
    id: "6",
    bulan: "Juni",
    musim: "Kemarau",
    tanaman: "Kacang Tanah",
    kondisiOptimal: false,
    curahHujan: "25-75mm",
    suhu: "28-33°C",
    aktivitas: ["Perawatan kacang tanah", "Irigasi intensif", "Pemupukan"],
    tips: "Periode kemarau puncak, perlu irigasi yang baik",
    icon: "🥜",
    color: "bg-orange-100 text-orange-800",
  },
  {
    id: "7",
    bulan: "Juli",
    musim: "Kemarau",
    tanaman: "Ubi Kayu",
    kondisiOptimal: true,
    curahHujan: "25-50mm",
    suhu: "27-32°C",
    aktivitas: ["Panen kacang tanah", "Penanaman ubi kayu", "Persiapan lahan"],
    tips: "Ubi kayu tahan kemarau, cocok ditanam periode ini",
    icon: "🍠",
    color: "bg-purple-100 text-purple-800",
  },
  {
    id: "8",
    bulan: "Agustus",
    musim: "Kemarau",
    tanaman: "Ubi Kayu",
    kondisiOptimal: true,
    curahHujan: "25-50mm",
    suhu: "28-33°C",
    aktivitas: ["Perawatan ubi kayu", "Penyiangan", "Pembumbunan"],
    tips: "Ubi kayu mulai tumbuh, lakukan pembumbunan",
    icon: "🍠",
    color: "bg-purple-100 text-purple-800",
  },
  {
    id: "9",
    bulan: "September",
    musim: "Peralihan",
    tanaman: "Persiapan",
    kondisiOptimal: false,
    curahHujan: "50-100mm",
    suhu: "27-31°C",
    aktivitas: [
      "Perawatan ubi kayu",
      "Persiapan lahan musim hujan",
      "Pengolahan tanah",
    ],
    tips: "Persiapkan lahan untuk musim tanam berikutnya",
    icon: "🌱",
    color: "bg-gray-100 text-gray-800",
  },
  {
    id: "10",
    bulan: "Oktober",
    musim: "Peralihan",
    tanaman: "Jagung",
    kondisiOptimal: true,
    curahHujan: "100-150mm",
    suhu: "26-30°C",
    aktivitas: ["Penanaman jagung musim 2", "Pemupukan", "Pengairan"],
    tips: "Mulai musim hujan, waktu baik untuk jagung kedua",
    icon: "🌽",
    color: "bg-yellow-100 text-yellow-800",
  },
  {
    id: "11",
    bulan: "November",
    musim: "Hujan",
    tanaman: "Jagung",
    kondisiOptimal: true,
    curahHujan: "150-200mm",
    suhu: "25-29°C",
    aktivitas: ["Perawatan jagung", "Penyiangan", "Pengendalian hama"],
    tips: "Curah hujan meningkat, perhatikan drainase lahan",
    icon: "🌽",
    color: "bg-yellow-100 text-yellow-800",
  },
  {
    id: "12",
    bulan: "Desember",
    musim: "Hujan",
    tanaman: "Persiapan",
    kondisiOptimal: true,
    curahHujan: "200-250mm",
    suhu: "24-28°C",
    aktivitas: ["Panen jagung", "Persiapan rotasi", "Evaluasi hasil"],
    tips: "Evaluasi hasil panen dan rencanakan rotasi tahun depan",
    icon: "📊",
    color: "bg-blue-100 text-blue-800",
  },
];

export default function MusimPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  if (!sumberDaya || params.id !== "palawija") {
    notFound();
  }

  const currentMonth = plantingCalendar[selectedMonth];

  const getSeasonIcon = (musim: string) => {
    switch (musim) {
      case "Hujan":
        return <CloudRain className="w-5 h-5 text-blue-600" />;
      case "Kemarau":
        return <Sun className="w-5 h-5 text-yellow-600" />;
      case "Peralihan":
        return <Cloud className="w-5 h-5 text-gray-600" />;
      default:
        return <Cloud className="w-5 h-5 text-gray-600" />;
    }
  };

  const getSeasonColor = (musim: string) => {
    switch (musim) {
      case "Hujan":
        return "bg-blue-100 text-blue-800";
      case "Kemarau":
        return "bg-yellow-100 text-yellow-800";
      case "Peralihan":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href={`/sumber-daya-alam/${params.id}`}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Kalender Tanam Palawija
            </h1>
            <p className="text-gray-600">
              Jadwal tanam optimal berdasarkan musim dan cuaca
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Month Highlight */}
            <Card className="border-2 border-green-200">
              <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getSeasonIcon(currentMonth.musim)}
                    <div>
                      <CardTitle className="text-2xl">
                        {currentMonth.bulan} 2024
                      </CardTitle>
                      <Badge className={getSeasonColor(currentMonth.musim)}>
                        Musim {currentMonth.musim}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-6xl">{currentMonth.icon}</div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Kondisi Cuaca
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Curah Hujan:</span>
                        <span className="font-medium">
                          {currentMonth.curahHujan}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Suhu:</span>
                        <span className="font-medium">{currentMonth.suhu}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tanaman Utama:</span>
                        <Badge className={currentMonth.color}>
                          {currentMonth.tanaman}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Aktivitas Bulan Ini
                    </h4>
                    <div className="space-y-2">
                      {currentMonth.aktivitas.map((aktivitas, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 text-sm"
                        >
                          <Sprout className="w-4 h-4 text-green-600" />
                          <span>{aktivitas}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">
                    💡 Tips Bulan Ini
                  </h4>
                  <p className="text-sm text-green-800">{currentMonth.tips}</p>
                </div>
              </CardContent>
            </Card>

            {/* Monthly Calendar Grid */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-blue-600" />
                  Kalender Tanam Tahunan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {plantingCalendar.map((month, index) => (
                    <div
                      key={month.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                        selectedMonth === index
                          ? "border-green-500 bg-green-50"
                          : "border-gray-200"
                      }`}
                      onClick={() => setSelectedMonth(index)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {getSeasonIcon(month.musim)}
                          <span className="font-semibold">{month.bulan}</span>
                        </div>
                        <span className="text-2xl">{month.icon}</span>
                      </div>

                      <Badge className={month.color}>{month.tanaman}</Badge>

                      <div className="mt-2 text-xs text-gray-600">
                        <div className="flex justify-between">
                          <span>Hujan:</span>
                          <span>{month.curahHujan}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Suhu:</span>
                          <span>{month.suhu}</span>
                        </div>
                      </div>

                      {month.kondisiOptimal && (
                        <div className="mt-2">
                          <Badge className="bg-green-100 text-green-800 text-xs">
                            ✓ Optimal
                          </Badge>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Calendar Widget */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Kalender</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            {/* Seasonal Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Ringkasan Musim</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CloudRain className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-blue-900">
                      Musim Hujan
                    </span>
                  </div>
                  <p className="text-sm text-blue-800">
                    Nov - Mar: Ideal untuk jagung dan kedelai
                  </p>
                </div>

                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Sun className="w-4 h-4 text-yellow-600" />
                    <span className="font-medium text-yellow-900">
                      Musim Kemarau
                    </span>
                  </div>
                  <p className="text-sm text-yellow-800">
                    Apr - Okt: Cocok untuk ubi kayu dan kacang tanah
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Aksi Cepat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  Buat Jadwal Tanam
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Cloud className="w-4 h-4 mr-2" />
                  Prakiraan Cuaca
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Sprout className="w-4 h-4 mr-2" />
                  Panduan Tanam
                </Button>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tips Kalender Tanam</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    🌧️ Manfaatkan awal musim hujan untuk jagung
                  </p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    ☀️ Tanam ubi kayu saat kemarau untuk hasil optimal
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    🔄 Rotasi tanaman sesuai musim untuk kesuburan tanah
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
