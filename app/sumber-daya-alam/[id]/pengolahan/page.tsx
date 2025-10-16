"use client";

import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Factory,
  Clock,
  Thermometer,
  Droplets,
  Package,
} from "lucide-react";
import { Navbar } from "@/components/navbar";

const processingMethods = [
  {
    id: "sheet",
    nama: "Rubber Sheet (Lembaran)",
    deskripsi: "Lateks diolah menjadi lembaran karet dengan ketebalan standar",
    waktuProses: "3-5 hari",
    rendemen: "85-90%",
    hargaJual: 18000,
    tingkatKesulitan: "Mudah",
    peralatan: [
      "Mangkok penampung",
      "Pisau sadap",
      "Mesin gilingan",
      "Rak penjemuran",
    ],
    tahapan: [
      "Penyadapan lateks segar",
      "Penggumpalan dengan asam format",
      "Pencucian dan pembersihan",
      "Penggiling menjadi lembaran",
      "Penjemuran 3-5 hari",
      "Pengemasan dan penyimpanan",
    ],
    tips: [
      "Gunakan asam format 2-3%",
      "Jemur di tempat teduh",
      "Bolak-balik setiap 2 jam",
      "Hindari hujan langsung",
    ],
  },
  {
    id: "crepe",
    nama: "Crepe Rubber",
    deskripsi: "Karet berkualitas tinggi dengan tekstur bergelombang",
    waktuProses: "4-6 hari",
    rendemen: "80-85%",
    hargaJual: 20000,
    tingkatKesulitan: "Sedang",
    peralatan: [
      "Tangki koagulasi",
      "Mesin crepe",
      "Alat pencuci",
      "Ruang asap",
    ],
    tahapan: [
      "Penyaringan lateks segar",
      "Koagulasi dengan asam",
      "Pencucian berulang",
      "Penggilingan crepe",
      "Pengasapan 2-3 hari",
      "Pengeringan final",
    ],
    tips: [
      "Saring lateks 2x",
      "Cuci hingga air jernih",
      "Asap dengan kayu karet",
      "Kontrol suhu 50-60°C",
    ],
  },
  {
    id: "block",
    nama: "Block Rubber",
    deskripsi: "Karet dalam bentuk balok untuk industri",
    waktuProses: "2-3 hari",
    rendemen: "90-95%",
    hargaJual: 16500,
    tingkatKesulitan: "Mudah",
    peralatan: [
      "Cetakan balok",
      "Mesin press",
      "Timbangan",
      "Plastik wrapping",
    ],
    tahapan: [
      "Penggumpalan lateks",
      "Pemotongan sesuai ukuran",
      "Pencetakan balok",
      "Pengepresan",
      "Pengeringan singkat",
      "Pembungkusan plastik",
    ],
    tips: [
      "Potong ukuran seragam",
      "Press dengan tekanan konstan",
      "Keringkan permukaan saja",
      "Bungkus rapat anti jamur",
    ],
  },
];

export default function PengolahanPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);

  if (!sumberDaya || params.id !== "karet") {
    notFound();
  }

  const formatRupiah = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Mudah":
        return "bg-green-100 text-green-800";
      case "Sedang":
        return "bg-yellow-100 text-yellow-800";
      case "Sulit":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getRendemenProgress = (rendemen: string) => {
    const percentage = Number.parseInt(rendemen.split("-")[0]);
    return percentage;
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
              Pengolahan Lateks
            </h1>
            <p className="text-gray-600">
              Teknik pengolahan lateks menjadi sheet, crepe, dan block rubber
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">3</div>
              <p className="text-sm text-gray-600">Metode Pengolahan</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">87%</div>
              <p className="text-sm text-gray-600">Rendemen Rata-rata</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">
                {formatRupiah(
                  Math.max(...processingMethods.map((m) => m.hargaJual))
                )}
              </div>
              <p className="text-sm text-gray-600">Harga Tertinggi</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">4</div>
              <p className="text-sm text-gray-600">Hari Proses</p>
            </CardContent>
          </Card>
        </div>

        {/* Processing Methods */}
        <div className="space-y-8">
          {processingMethods.map((method) => (
            <Card key={method.id} className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Factory className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{method.nama}</CardTitle>
                      <p className="text-gray-600">{method.deskripsi}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">
                      {formatRupiah(method.hargaJual)}
                    </div>
                    <p className="text-sm text-gray-600">per kg</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Waktu Proses</p>
                    <p className="font-semibold">{method.waktuProses}</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Package className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Rendemen</p>
                    <p className="font-semibold">{method.rendemen}</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Badge
                      className={getDifficultyColor(method.tingkatKesulitan)}
                    >
                      {method.tingkatKesulitan}
                    </Badge>
                    <p className="text-sm text-gray-600 mt-1">
                      Tingkat Kesulitan
                    </p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="mb-2">
                      <Progress
                        value={getRendemenProgress(method.rendemen)}
                        className="h-2"
                      />
                    </div>
                    <p className="text-sm text-gray-600">Efisiensi</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Equipment */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Package className="w-4 h-4 text-blue-600" />
                      Peralatan Dibutuhkan
                    </h4>
                    <div className="space-y-2">
                      {method.peralatan.map((alat, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 text-sm"
                        >
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-gray-700">{alat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Process Steps */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Factory className="w-4 h-4 text-green-600" />
                      Tahapan Proses
                    </h4>
                    <div className="space-y-2">
                      {method.tahapan.map((tahap, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 text-sm"
                        >
                          <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-semibold text-xs">
                            {index + 1}
                          </div>
                          <span className="text-gray-700">{tahap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tips */}
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-orange-600" />
                    Tips & Trik
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {method.tips.map((tip, index) => (
                      <div key={index} className="p-3 bg-orange-50 rounded-lg">
                        <p className="text-sm text-orange-800">💡 {tip}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-6 pt-4 border-t">
                  <Button>
                    <Factory className="w-4 h-4 mr-2" />
                    Mulai Proses
                  </Button>
                  <Button variant="outline" className="bg-transparent">
                    <Clock className="w-4 h-4 mr-2" />
                    Jadwal Produksi
                  </Button>
                  <Button variant="outline" className="bg-transparent">
                    <Droplets className="w-4 h-4 mr-2" />
                    Hitung Kebutuhan
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* General Tips */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Tips Umum Pengolahan Lateks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">
                  🧪 Kualitas Lateks
                </h4>
                <p className="text-sm text-blue-800">
                  Gunakan lateks segar dengan KKK tinggi
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">
                  🧽 Kebersihan
                </h4>
                <p className="text-sm text-green-800">
                  Jaga kebersihan alat dan area kerja
                </p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-semibold text-yellow-900 mb-2">
                  🌡️ Suhu & Kelembaban
                </h4>
                <p className="text-sm text-yellow-800">
                  Kontrol suhu dan kelembaban ruangan
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">
                  📦 Penyimpanan
                </h4>
                <p className="text-sm text-purple-800">
                  Simpan di tempat kering dan bersih
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
