"use client";

import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ShoppingCart,
  MapPin,
  Phone,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { useState } from "react";

const marketData = [
  {
    id: "1",
    nama: "Pasar Induk Kramat Jati",
    jenis: "Pasar Grosir",
    lokasi: "Jakarta Timur",
    jarak: "45 km",
    komoditas: ["Jagung", "Kedelai", "Kacang Tanah", "Ubi Kayu"],
    kapasitas: "500 ton/hari",
    jamOperasi: "04:00 - 12:00",
    kontak: "+62 21-8009876",
    rating: 4.8,
    harga: {
      jagung: 5200,
      kedelai: 8500,
      kacangTanah: 12000,
      ubiKayu: 2500,
    },
    persyaratan: [
      "Kualitas Grade A",
      "Kemasan Karung 50kg",
      "Surat Asal",
      "Minimal 1 ton",
    ],
    pembayaran: "Cash/Transfer",
    status: "Aktif",
  },
  {
    id: "2",
    nama: "Koperasi Tani Sejahtera",
    jenis: "Koperasi",
    lokasi: "Kecamatan Sungai Raya",
    jarak: "8 km",
    komoditas: ["Jagung", "Kedelai", "Ubi Kayu"],
    kapasitas: "50 ton/hari",
    jamOperasi: "07:00 - 17:00",
    kontak: "+62 561-234567",
    rating: 4.6,
    harga: {
      jagung: 5000,
      kedelai: 8200,
      kacangTanah: 0,
      ubiKayu: 2300,
    },
    persyaratan: ["Anggota Koperasi", "Kualitas Baik", "Timbang Ulang"],
    pembayaran: "Cash/Kredit 30 hari",
    status: "Aktif",
  },
  {
    id: "3",
    nama: "CV. Agro Mandiri",
    jenis: "Pedagang Besar",
    lokasi: "Pontianak",
    jarak: "25 km",
    komoditas: ["Jagung", "Kacang Tanah"],
    kapasitas: "100 ton/hari",
    jamOperasi: "08:00 - 16:00",
    kontak: "+62 561-345678",
    rating: 4.4,
    harga: {
      jagung: 5100,
      kedelai: 0,
      kacangTanah: 11800,
      ubiKayu: 0,
    },
    persyaratan: ["Kontrak Kerjasama", "Pengiriman Terjadwal", "Asuransi"],
    pembayaran: "Transfer/LC",
    status: "Aktif",
  },
  {
    id: "4",
    nama: "Pasar Tradisional Sungai Raya",
    jenis: "Pasar Lokal",
    lokasi: "Pusat Kota",
    jarak: "12 km",
    komoditas: ["Jagung", "Kedelai", "Kacang Tanah", "Ubi Kayu"],
    kapasitas: "20 ton/hari",
    jamOperasi: "05:00 - 15:00",
    kontak: "+62 561-456789",
    rating: 4.2,
    harga: {
      jagung: 4800,
      kedelai: 7800,
      kacangTanah: 11500,
      ubiKayu: 2200,
    },
    persyaratan: ["Kualitas Segar", "Kemasan Bersih"],
    pembayaran: "Cash",
    status: "Aktif",
  },
];

export default function PasarPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);
  const [selectedCommodity, setSelectedCommodity] = useState("jagung");
  const [quantity, setQuantity] = useState("");

  if (!sumberDaya || params.id !== "palawija") {
    notFound();
  }

  const formatRupiah = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const commodityNames = {
    jagung: "Jagung",
    kedelai: "Kedelai",
    kacangTanah: "Kacang Tanah",
    ubiKayu: "Ubi Kayu",
  };

  const getTypeColor = (jenis: string) => {
    switch (jenis) {
      case "Pasar Grosir":
        return "bg-blue-100 text-blue-800";
      case "Koperasi":
        return "bg-green-100 text-green-800";
      case "Pedagang Besar":
        return "bg-purple-100 text-purple-800";
      case "Pasar Lokal":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const calculateRevenue = (price: number) => {
    const qty = Number.parseFloat(quantity) || 0;
    return price * qty;
  };

  const filteredMarkets = marketData.filter(
    (market) => market.harga[selectedCommodity as keyof typeof market.harga] > 0
  );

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
              Akses Pasar Palawija
            </h1>
            <p className="text-gray-600">
              Informasi pasar dan pembeli komoditas palawija
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Filter & Calculator */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-green-600" />
                  Cari Pasar
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="komoditas">Komoditas</Label>
                  <select
                    id="komoditas"
                    value={selectedCommodity}
                    onChange={(e) => setSelectedCommodity(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="jagung">🌽 Jagung</option>
                    <option value="kedelai">🫘 Kedelai</option>
                    <option value="kacangTanah">🥜 Kacang Tanah</option>
                    <option value="ubiKayu">🍠 Ubi Kayu</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="quantity">Jumlah (kg)</Label>
                  <Input
                    id="quantity"
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Masukkan jumlah"
                  />
                </div>

                <Button className="w-full">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Cari Pembeli
                </Button>
              </CardContent>
            </Card>

            {/* Market Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Statistik Pasar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Pasar</span>
                  <span className="font-semibold">{marketData.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Pasar Aktif</span>
                  <span className="font-semibold">
                    {marketData.filter((m) => m.status === "Aktif").length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Kapasitas Total</span>
                  <span className="font-semibold">670 ton/hari</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    Rating Rata-rata
                  </span>
                  <span className="font-semibold">4.5 ⭐</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Market List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  Daftar Pasar untuk{" "}
                  {
                    commodityNames[
                      selectedCommodity as keyof typeof commodityNames
                    ]
                  }
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredMarkets.map((market) => {
                    const price =
                      market.harga[
                        selectedCommodity as keyof typeof market.harga
                      ];
                    const revenue = calculateRevenue(price);

                    return (
                      <div
                        key={market.id}
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                              <ShoppingCart className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">
                                {market.nama}
                              </h4>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge className={getTypeColor(market.jenis)}>
                                  {market.jenis}
                                </Badge>
                                <div className="flex items-center gap-1">
                                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                  <span className="text-sm font-medium">
                                    {market.rating}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">
                              {formatRupiah(price)}
                            </div>
                            <p className="text-sm text-gray-600">per kg</p>
                            {quantity && (
                              <p className="text-sm text-blue-600 font-medium">
                                Total: {formatRupiah(revenue)}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-500" />
                            <span>
                              {market.lokasi} ({market.jarak})
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-500" />
                            <span>{market.kapasitas}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-gray-500" />
                            <span>{market.kontak}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-sm font-medium text-gray-900 mb-2">
                              Komoditas Diterima:
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {market.komoditas.map((komoditas, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {komoditas}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 mb-2">
                              Persyaratan:
                            </p>
                            <div className="space-y-1">
                              {market.persyaratan
                                .slice(0, 2)
                                .map((req, index) => (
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
                        </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-4">
                          <div>
                            <p className="text-sm text-gray-600">Jam Operasi</p>
                            <p className="font-medium">{market.jamOperasi}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Pembayaran</p>
                            <p className="font-medium">{market.pembayaran}</p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm">
                            <Phone className="w-4 h-4 mr-1" />
                            Hubungi
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-transparent"
                          >
                            <MapPin className="w-4 h-4 mr-1" />
                            Lokasi
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-transparent"
                          >
                            <TrendingUp className="w-4 h-4 mr-1" />
                            Tren Harga
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Tips Akses Pasar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">
                      💰 Bandingkan Harga
                    </h4>
                    <p className="text-sm text-green-800">
                      Cek harga di beberapa pasar sebelum menjual
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">
                      📋 Siapkan Dokumen
                    </h4>
                    <p className="text-sm text-blue-800">
                      Lengkapi surat asal dan dokumen kualitas
                    </p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-semibold text-yellow-900 mb-2">
                      🤝 Jalin Relasi
                    </h4>
                    <p className="text-sm text-yellow-800">
                      Bangun hubungan baik dengan pembeli tetap
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-2">
                      📦 Kualitas Terjaga
                    </h4>
                    <p className="text-sm text-purple-800">
                      Pastikan kualitas dan kemasan sesuai standar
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
