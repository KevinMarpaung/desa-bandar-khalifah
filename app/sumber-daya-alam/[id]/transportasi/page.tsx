"use client";

import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Truck,
  MapPin,
  Clock,
  Phone,
  Calculator,
  Calendar,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { useState } from "react";

const transportData = [
  {
    id: "1",
    nama: "CV. Angkutan Sawit Jaya",
    jenisTruk: "Truk Besar (10 ton)",
    tarif: 150000,
    area: "Seluruh Kecamatan",
    kontak: "+62 812-3456-7890",
    rating: 4.8,
    status: "Tersedia",
    estimasiWaktu: "2-3 jam",
  },
  {
    id: "2",
    nama: "Transportasi Makmur",
    jenisTruk: "Truk Sedang (7 ton)",
    tarif: 120000,
    area: "Radius 15 km",
    kontak: "+62 813-4567-8901",
    rating: 4.6,
    status: "Tersedia",
    estimasiWaktu: "1-2 jam",
  },
  {
    id: "3",
    nama: "Logistik Sawit Prima",
    jenisTruk: "Truk Kecil (5 ton)",
    tarif: 100000,
    area: "Lokal Desa",
    kontak: "+62 814-5678-9012",
    rating: 4.4,
    status: "Booking",
    estimasiWaktu: "1 jam",
  },
];

export default function TransportasiPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);
  const [beratTBS, setBeratTBS] = useState("");
  const [tujuan, setTujuan] = useState("");
  const [jadwal, setJadwal] = useState("");

  if (!sumberDaya || params.id !== "sawit") {
    notFound();
  }

  const formatRupiah = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Tersedia":
        return "bg-green-100 text-green-800";
      case "Booking":
        return "bg-yellow-100 text-yellow-800";
      case "Tidak Tersedia":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const calculateCost = (tarif: number) => {
    const berat = Number.parseFloat(beratTBS) || 0;
    if (berat <= 5) return tarif;
    if (berat <= 7) return tarif * 1.2;
    if (berat <= 10) return tarif * 1.5;
    return tarif * 2;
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
              Logistik & Transportasi TBS
            </h1>
            <p className="text-gray-600">
              Koordinasi pengangkutan TBS ke pabrik kelapa sawit
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-blue-600" />
                  Booking Transportasi
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="berat">Berat TBS (ton)</Label>
                  <Input
                    id="berat"
                    type="number"
                    value={beratTBS}
                    onChange={(e) => setBeratTBS(e.target.value)}
                    placeholder="Masukkan berat TBS"
                  />
                </div>

                <div>
                  <Label htmlFor="tujuan">Tujuan PKS</Label>
                  <Select value={tujuan} onValueChange={setTujuan}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih PKS tujuan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sinar-mas">
                        PKS Sinar Mas (5 km)
                      </SelectItem>
                      <SelectItem value="wilmar">PKS Wilmar (8 km)</SelectItem>
                      <SelectItem value="astra">
                        PKS Astra Agro (12 km)
                      </SelectItem>
                      <SelectItem value="musim-mas">
                        PKS Musim Mas (15 km)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="jadwal">Jadwal Pengangkutan</Label>
                  <Select value={jadwal} onValueChange={setJadwal}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih jadwal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pagi">Pagi (06:00 - 10:00)</SelectItem>
                      <SelectItem value="siang">
                        Siang (10:00 - 14:00)
                      </SelectItem>
                      <SelectItem value="sore">Sore (14:00 - 18:00)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full">
                  <Truck className="w-4 h-4 mr-2" />
                  Cari Transportasi
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Statistik Hari Ini</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    Total Pengiriman
                  </span>
                  <span className="font-semibold">12 trip</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">TBS Terangkut</span>
                  <span className="font-semibold">85 ton</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Truk Tersedia</span>
                  <span className="font-semibold">8 unit</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Transport Options */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-green-600" />
                  Pilihan Transportasi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transportData.map((transport) => (
                    <div
                      key={transport.id}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Truck className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">
                              {transport.nama}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {transport.jenisTruk}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={getStatusColor(transport.status)}>
                            {transport.status}
                          </Badge>
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-yellow-500">★</span>
                            <span className="text-sm font-medium">
                              {transport.rating}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span>{transport.area}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <span>{transport.estimasiWaktu}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <span>{transport.kontak}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-4">
                        <div>
                          <p className="text-sm text-gray-600">Tarif Dasar</p>
                          <p className="text-lg font-bold text-green-600">
                            {formatRupiah(transport.tarif)}
                          </p>
                        </div>
                        {beratTBS && (
                          <div className="text-right">
                            <p className="text-sm text-gray-600">
                              Estimasi Biaya
                            </p>
                            <p className="text-lg font-bold text-blue-600">
                              {formatRupiah(calculateCost(transport.tarif))}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          disabled={transport.status !== "Tersedia"}
                        >
                          <Calendar className="w-4 h-4 mr-1" />
                          Book Sekarang
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="bg-transparent"
                        >
                          <Phone className="w-4 h-4 mr-1" />
                          Hubungi
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="bg-transparent"
                        >
                          <MapPin className="w-4 h-4 mr-1" />
                          Lacak
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Tips Transportasi TBS</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">
                      ⏰ Waktu Optimal
                    </h4>
                    <p className="text-sm text-green-800">
                      Angkut TBS dalam 24 jam setelah panen
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">
                      📦 Kemasan Proper
                    </h4>
                    <p className="text-sm text-blue-800">
                      Gunakan karung atau container yang bersih
                    </p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-semibold text-yellow-900 mb-2">
                      📋 Dokumen Lengkap
                    </h4>
                    <p className="text-sm text-yellow-800">
                      Siapkan surat jalan dan dokumen asal
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-2">
                      💰 Negosiasi Harga
                    </h4>
                    <p className="text-sm text-purple-800">
                      Bandingkan tarif dari beberapa transporter
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
