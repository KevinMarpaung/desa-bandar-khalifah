"use client";

import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Factory,
  MapPin,
  Phone,
  Clock,
  Truck,
  Star,
} from "lucide-react";
import { Navbar } from "@/components/navbar";

const pabrikData = [
  {
    id: "1",
    nama: "PKS Sinar Mas",
    alamat: "Jl. Industri No. 15, Kec. Sungai Raya",
    jarak: "5 km",
    kapasitas: "60 ton TBS/jam",
    jamOperasi: "06:00 - 18:00",
    hargaTBS: 1520,
    rating: 4.8,
    kontak: "+62 561-123456",
    email: "pks.sinarmas@company.com",
    fasilitas: [
      "Timbangan Digital",
      "Lab Kualitas",
      "Gudang Penyimpanan",
      "Area Parkir Truk",
    ],
    persyaratan: [
      "TBS Fresh (< 24 jam)",
      "Kadar Air < 25%",
      "Bebas Kotoran",
      "Surat Jalan Lengkap",
    ],
    status: "Beroperasi",
  },
  {
    id: "2",
    nama: "PKS Wilmar International",
    alamat: "Jl. Perkebunan Raya Km 8, Desa Makmur",
    jarak: "8 km",
    kapasitas: "45 ton TBS/jam",
    jamOperasi: "05:30 - 17:30",
    hargaTBS: 1510,
    rating: 4.6,
    kontak: "+62 561-234567",
    email: "pks.wilmar@company.com",
    fasilitas: [
      "Timbangan Otomatis",
      "Quality Control",
      "Cold Storage",
      "Workshop",
    ],
    persyaratan: [
      "TBS Grade A",
      "Dokumen Asal",
      "Kadar Kotoran < 5%",
      "Berat Min 1 ton",
    ],
    status: "Beroperasi",
  },
  {
    id: "3",
    nama: "PKS Astra Agro Lestari",
    alamat: "Komplek Industri Sawit, Jl. Agro No. 22",
    jarak: "12 km",
    kapasitas: "80 ton TBS/jam",
    jamOperasi: "24 Jam",
    hargaTBS: 1500,
    rating: 4.9,
    kontak: "+62 561-345678",
    email: "pks.astra@company.com",
    fasilitas: [
      "Sistem Otomatis",
      "Lab Terakreditasi",
      "Tangki CPO",
      "Genset Backup",
    ],
    persyaratan: [
      "Kontrak Kerjasama",
      "TBS Berkualitas",
      "Pengiriman Terjadwal",
      "Asuransi",
    ],
    status: "Beroperasi",
  },
  {
    id: "4",
    nama: "PKS Musim Mas",
    alamat: "Kawasan Industri Terpadu, Blok C-15",
    jarak: "15 km",
    kapasitas: "35 ton TBS/jam",
    jamOperasi: "06:00 - 22:00",
    hargaTBS: 1495,
    rating: 4.4,
    kontak: "+62 561-456789",
    email: "pks.musimmas@company.com",
    fasilitas: [
      "Conveyor System",
      "Steam Boiler",
      "Effluent Treatment",
      "Canteen",
    ],
    persyaratan: [
      "Registrasi Supplier",
      "TBS Segar",
      "Transportasi Proper",
      "Payment Terms",
    ],
    status: "Maintenance",
  },
];

export default function PabrikPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);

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
      case "Beroperasi":
        return "bg-green-100 text-green-800";
      case "Maintenance":
        return "bg-yellow-100 text-yellow-800";
      case "Tutup":
        return "bg-red-100 text-red-800";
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
              Pabrik Kelapa Sawit (PKS)
            </h1>
            <p className="text-gray-600">
              Informasi dan kontak pabrik pengolahan TBS terdekat
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">
                {pabrikData.length}
              </div>
              <p className="text-sm text-gray-600">Total PKS</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">
                {pabrikData.filter((p) => p.status === "Beroperasi").length}
              </div>
              <p className="text-sm text-gray-600">Beroperasi</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(
                  (pabrikData.reduce((acc, p) => acc + p.rating, 0) /
                    pabrikData.length) *
                    10
                ) / 10}
              </div>
              <p className="text-sm text-gray-600">Rating Rata-rata</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">
                {formatRupiah(Math.max(...pabrikData.map((p) => p.hargaTBS)))}
              </div>
              <p className="text-sm text-gray-600">Harga Tertinggi</p>
            </CardContent>
          </Card>
        </div>

        {/* PKS List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {pabrikData.map((pks) => (
            <Card key={pks.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <Factory className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{pks.nama}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium">
                            {pks.rating}
                          </span>
                        </div>
                        <Badge className={getStatusColor(pks.status)}>
                          {pks.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">
                      {formatRupiah(pks.hargaTBS)}
                    </div>
                    <p className="text-sm text-gray-600">per kg TBS</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span>{pks.jarak}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span>{pks.jamOperasi}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Factory className="w-4 h-4 text-gray-500" />
                    <span>{pks.kapasitas}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span>{pks.kontak}</span>
                  </div>
                </div>

                {/* Address */}
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    Alamat:
                  </p>
                  <p className="text-sm text-gray-600">{pks.alamat}</p>
                </div>

                {/* Facilities */}
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-2">
                    Fasilitas:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {pks.fasilitas.map((fasilitas, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {fasilitas}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Requirements */}
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-2">
                    Persyaratan:
                  </p>
                  <div className="space-y-1">
                    {pks.persyaratan.slice(0, 2).map((req, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-xs text-gray-600"
                      >
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t">
                  <Button size="sm" className="flex-1">
                    <Phone className="w-4 h-4 mr-1" />
                    Hubungi
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 bg-transparent"
                  >
                    <MapPin className="w-4 h-4 mr-1" />
                    Lokasi
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-transparent"
                  >
                    <Truck className="w-4 h-4 mr-1" />
                    Kirim TBS
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tips Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Tips Memilih PKS</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">
                  💰 Harga Kompetitif
                </h4>
                <p className="text-sm text-green-800">
                  Bandingkan harga TBS dari berbagai PKS
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">
                  📍 Jarak Terdekat
                </h4>
                <p className="text-sm text-blue-800">
                  Pilih PKS terdekat untuk efisiensi biaya transport
                </p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-semibold text-yellow-900 mb-2">
                  ⏰ Jam Operasi
                </h4>
                <p className="text-sm text-yellow-800">
                  Pastikan jam operasi sesuai jadwal panen
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">
                  ⭐ Rating & Review
                </h4>
                <p className="text-sm text-purple-800">
                  Pilih PKS dengan rating dan layanan terbaik
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
