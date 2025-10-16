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
  Scissors,
  Clock,
  Droplets,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { Navbar } from "@/components/navbar";

const tappingSchedule = [
  {
    id: "1",
    blok: "Blok A",
    panel: "Panel 1",
    jadwalSadap: "Setiap Hari",
    waktuSadap: "05:00 - 07:00",
    produksiHarian: "25 kg",
    status: "active",
    rotasiBerikutnya: "2024-02-15",
  },
  {
    id: "2",
    blok: "Blok B",
    panel: "Panel 2",
    jadwalSadap: "Setiap Hari",
    waktuSadap: "05:30 - 07:30",
    produksiHarian: "30 kg",
    status: "active",
    rotasiBerikutnya: "2024-02-20",
  },
  {
    id: "3",
    blok: "Blok C",
    panel: "Panel 1",
    jadwalSadap: "Istirahat",
    waktuSadap: "-",
    produksiHarian: "0 kg",
    status: "resting",
    rotasiBerikutnya: "2024-01-25",
  },
];

export default function SadapPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);

  if (!sumberDaya || params.id !== "karet") {
    notFound();
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "resting":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Aktif Sadap";
      case "resting":
        return "Istirahat";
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
              Jadwal Penyadapan Karet
            </h1>
            <p className="text-gray-600">
              Kelola jadwal sadap harian dan rotasi panel karet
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
                  <div className="text-2xl font-bold text-green-600">55</div>
                  <p className="text-sm text-gray-600">
                    Produksi Hari Ini (kg)
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">1.2</div>
                  <p className="text-sm text-gray-600">Ton Bulan Ini</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">2</div>
                  <p className="text-sm text-gray-600">Panel Aktif</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">85%</div>
                  <p className="text-sm text-gray-600">Efisiensi Sadap</p>
                </CardContent>
              </Card>
            </div>

            {/* Tapping Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-blue-600" />
                  Jadwal Penyadapan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tappingSchedule.map((schedule) => (
                    <div
                      key={schedule.id}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Scissors className="w-5 h-5 text-blue-600" />
                          <div>
                            <h4 className="font-semibold text-gray-900">
                              {schedule.blok} - {schedule.panel}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {schedule.jadwalSadap}
                            </p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(schedule.status)}>
                          {getStatusText(schedule.status)}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <span className="text-gray-500">Waktu Sadap:</span>
                          <div className="font-medium flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {schedule.waktuSadap}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-500">
                            Produksi Harian:
                          </span>
                          <div className="font-medium flex items-center gap-1">
                            <Droplets className="w-4 h-4" />
                            {schedule.produksiHarian}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-500">
                            Rotasi Berikutnya:
                          </span>
                          <div className="font-medium">
                            {schedule.rotasiBerikutnya}
                          </div>
                        </div>
                      </div>

                      {schedule.status === "active" && (
                        <div className="mb-4">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Progress Panel</span>
                            <span>75%</span>
                          </div>
                          <Progress value={75} className="h-2" />
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Edit Jadwal
                        </Button>
                        {schedule.status === "resting" && (
                          <Button size="sm">Mulai Sadap</Button>
                        )}
                        {schedule.status === "active" && (
                          <Button size="sm" variant="outline">
                            <TrendingUp className="w-4 h-4 mr-1" />
                            Lihat Produksi
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Jadwal Hari Ini</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">Blok A - Panel 1</p>
                      <p className="text-sm text-gray-600">05:00 - 07:00</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Aktif</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">Blok B - Panel 2</p>
                      <p className="text-sm text-gray-600">05:30 - 07:30</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Aktif</Badge>
                  </div>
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
                  <Calendar className="w-4 h-4 mr-2" />
                  Atur Rotasi Panel
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Droplets className="w-4 h-4 mr-2" />
                  Catat Produksi
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Laporan Harian
                </Button>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tips Penyadapan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    🌅 Sadap pagi hari (05:00-07:00) untuk hasil optimal
                  </p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    🔄 Rotasi panel setiap 3-4 bulan
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    ⚡ Gunakan pisau sadap yang tajam dan bersih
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
