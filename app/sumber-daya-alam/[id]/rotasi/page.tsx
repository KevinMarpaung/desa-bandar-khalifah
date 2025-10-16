"use client";

import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Sprout, Calendar, TrendingUp, Leaf } from "lucide-react";
import { Navbar } from "@/components/navbar";

const rotationPlan = [
  {
    id: "1",
    blok: "Blok A (5 ha)",
    musimSekarang: "Jagung",
    tanggalTanam: "2024-01-10",
    estimasiPanen: "2024-04-10",
    musimBerikutnya: "Kedelai",
    progress: 65,
    status: "growing",
  },
  {
    id: "2",
    blok: "Blok B (5 ha)",
    musimSekarang: "Kedelai",
    tanggalTanam: "2023-12-15",
    estimasiPanen: "2024-03-15",
    musimBerikutnya: "Kacang Tanah",
    progress: 85,
    status: "almost_ready",
  },
  {
    id: "3",
    blok: "Blok C (5 ha)",
    musimSekarang: "Ubi Kayu",
    tanggalTanam: "2023-10-01",
    estimasiPanen: "2024-08-01",
    musimBerikutnya: "Jagung",
    progress: 45,
    status: "growing",
  },
  {
    id: "4",
    blok: "Blok D (5 ha)",
    musimSekarang: "Kacang Tanah",
    tanggalTanam: "2024-01-05",
    estimasiPanen: "2024-04-05",
    musimBerikutnya: "Ubi Kayu",
    progress: 70,
    status: "growing",
  },
];

const cropInfo = {
  Jagung: {
    icon: "🌽",
    color: "bg-yellow-100 text-yellow-800",
    duration: "3 bulan",
  },
  Kedelai: {
    icon: "🫘",
    color: "bg-green-100 text-green-800",
    duration: "3 bulan",
  },
  "Kacang Tanah": {
    icon: "🥜",
    color: "bg-orange-100 text-orange-800",
    duration: "3 bulan",
  },
  "Ubi Kayu": {
    icon: "🍠",
    color: "bg-purple-100 text-purple-800",
    duration: "10 bulan",
  },
};

export default function RotasiPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);

  if (!sumberDaya || params.id !== "palawija") {
    notFound();
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "growing":
        return "bg-blue-100 text-blue-800";
      case "almost_ready":
        return "bg-green-100 text-green-800";
      case "ready":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "growing":
        return "Sedang Tumbuh";
      case "almost_ready":
        return "Hampir Panen";
      case "ready":
        return "Siap Panen";
      default:
        return "Unknown";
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
              Rotasi Tanaman Palawija
            </h1>
            <p className="text-gray-600">
              Kelola rotasi jagung, kedelai, kacang tanah, dan ubi kayu
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">20</div>
                  <p className="text-sm text-gray-600">Total Lahan (ha)</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">4</div>
                  <p className="text-sm text-gray-600">Jenis Tanaman</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">3</div>
                  <p className="text-sm text-gray-600">Blok Aktif</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">65%</div>
                  <p className="text-sm text-gray-600">Progress Rata-rata</p>
                </CardContent>
              </Card>
            </div>

            {/* Rotation Plan */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sprout className="w-5 h-5 text-green-600" />
                  Rencana Rotasi Tanaman
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rotationPlan.map((plan) => {
                    const currentCrop =
                      cropInfo[plan.musimSekarang as keyof typeof cropInfo];
                    const nextCrop =
                      cropInfo[plan.musimBerikutnya as keyof typeof cropInfo];

                    return (
                      <div
                        key={plan.id}
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Leaf className="w-5 h-5 text-green-600" />
                            <div>
                              <h4 className="font-semibold text-gray-900">
                                {plan.blok}
                              </h4>
                              <p className="text-sm text-gray-600">
                                Tanam: {plan.tanggalTanam}
                              </p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(plan.status)}>
                            {getStatusText(plan.status)}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-2xl">
                                {currentCrop.icon}
                              </span>
                              <div>
                                <p className="font-medium">Musim Sekarang</p>
                                <Badge className={currentCrop.color}>
                                  {plan.musimSekarang}
                                </Badge>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600">
                              Panen: {plan.estimasiPanen}
                            </p>
                          </div>

                          <div className="p-3 bg-blue-50 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-2xl">{nextCrop.icon}</span>
                              <div>
                                <p className="font-medium">Musim Berikutnya</p>
                                <Badge className={nextCrop.color}>
                                  {plan.musimBerikutnya}
                                </Badge>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600">
                              Durasi: {nextCrop.duration}
                            </p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Progress Pertumbuhan</span>
                            <span>{plan.progress}%</span>
                          </div>
                          <Progress value={plan.progress} className="h-2" />
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            Edit Rencana
                          </Button>
                          {plan.status === "almost_ready" && (
                            <Button size="sm">
                              <Calendar className="w-4 h-4 mr-1" />
                              Jadwalkan Panen
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            <TrendingUp className="w-4 h-4 mr-1" />
                            Lihat Detail
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Crop Calendar */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Kalender Rotasi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(cropInfo).map(([crop, info]) => (
                    <div
                      key={crop}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{info.icon}</span>
                        <div>
                          <p className="font-medium">{crop}</p>
                          <p className="text-sm text-gray-600">
                            {info.duration}
                          </p>
                        </div>
                      </div>
                      <Badge className={info.color}>{crop}</Badge>
                    </div>
                  ))}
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
                  <Sprout className="w-4 h-4 mr-2" />
                  Buat Rencana Rotasi
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Calendar className="w-4 h-4 mr-2" />
                  Jadwal Tanam
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Analisis Produktivitas
                </Button>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tips Rotasi Tanaman</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    🌱 Rotasi membantu menjaga kesuburan tanah
                  </p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    🔄 Ganti jenis tanaman setiap musim
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    📅 Perhatikan waktu tanam yang tepat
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
