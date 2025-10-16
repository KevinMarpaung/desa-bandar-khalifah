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
  Clock,
  Truck,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { useState } from "react";

const harvestSchedule = [
  {
    id: "1",
    blok: "Blok A1",
    tanggalPanen: "2024-01-15",
    estimasiTBS: "2.5 ton",
    status: "scheduled",
    pekerja: "Tim 1 (5 orang)",
  },
  {
    id: "2",
    blok: "Blok A2",
    tanggalPanen: "2024-01-17",
    estimasiTBS: "3.2 ton",
    status: "completed",
    pekerja: "Tim 2 (6 orang)",
  },
  {
    id: "3",
    blok: "Blok B1",
    tanggalPanen: "2024-01-20",
    estimasiTBS: "2.8 ton",
    status: "scheduled",
    pekerja: "Tim 1 (5 orang)",
  },
  {
    id: "4",
    blok: "Blok B2",
    tanggalPanen: "2024-01-22",
    estimasiTBS: "3.5 ton",
    status: "pending",
    pekerja: "Tim 3 (7 orang)",
  },
];

export default function PanenPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );

  if (!sumberDaya || params.id !== "sawit") {
    notFound();
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "scheduled":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "scheduled":
        return <Clock className="w-4 h-4 text-blue-600" />;
      case "pending":
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "Selesai";
      case "scheduled":
        return "Terjadwal";
      case "pending":
        return "Menunggu";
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
              Jadwal Panen TBS
            </h1>
            <p className="text-gray-600">
              Kelola jadwal panen tandan buah segar (TBS) kelapa sawit
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">8.5</div>
                  <p className="text-sm text-gray-600">
                    Total TBS Bulan Ini (ton)
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">12</div>
                  <p className="text-sm text-gray-600">Jadwal Panen Aktif</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">3</div>
                  <p className="text-sm text-gray-600">Tim Panen</p>
                </CardContent>
              </Card>
            </div>

            {/* Harvest Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-green-600" />
                  Jadwal Panen Mendatang
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {harvestSchedule.map((schedule) => (
                    <div
                      key={schedule.id}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(schedule.status)}
                          <div>
                            <h4 className="font-semibold text-gray-900">
                              {schedule.blok}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {schedule.tanggalPanen}
                            </p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(schedule.status)}>
                          {getStatusText(schedule.status)}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Estimasi TBS:</span>
                          <span className="ml-2 font-medium">
                            {schedule.estimasiTBS}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500">Pekerja:</span>
                          <span className="ml-2 font-medium">
                            {schedule.pekerja}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline">
                          Edit Jadwal
                        </Button>
                        {schedule.status === "scheduled" && (
                          <Button size="sm">
                            <Truck className="w-4 h-4 mr-1" />
                            Siapkan Transportasi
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
            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Kalender Panen</CardTitle>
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

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Aksi Cepat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  Tambah Jadwal Panen
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Truck className="w-4 h-4 mr-2" />
                  Koordinasi Transportasi
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Laporan Hasil Panen
                </Button>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tips Panen TBS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    🌴 Panen TBS setiap 10-15 hari untuk kualitas optimal
                  </p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    ⏰ Panen sebaiknya dilakukan pagi hari (06:00-10:00)
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    🚛 Segera angkut TBS ke pabrik dalam 24 jam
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
