"use client";

import { useState } from "react";
import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Leaf,
  Droplets,
  TreePine,
  MapPin,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Search,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import Link from "next/link";

const categoryIcons = {
  Kehutanan: TreePine,
  "Sumber Daya Air": Droplets,
  Pertanian: Leaf,
};

const statusColors = {
  "Aktif Dikelola": "bg-green-100 text-green-800",
  "Terjaga Baik": "bg-blue-100 text-blue-800",
  Produktif: "bg-yellow-100 text-yellow-800",
  Dilindungi: "bg-purple-100 text-purple-800",
};

const potensiColors = {
  "Sangat Tinggi": "bg-red-100 text-red-800",
  Tinggi: "bg-orange-100 text-orange-800",
  Sedang: "bg-yellow-100 text-yellow-800",
  Rendah: "bg-gray-100 text-gray-800",
};

export default function SumberDayaAlamPage() {
  const { data } = useDesa();
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = [
    "Semua",
    ...Array.from(new Set(data.sumberDayaAlam.map((item) => item.kategori))),
  ];

  const filteredData = data.sumberDayaAlam.filter((item) => {
    return selectedCategory === "Semua" || item.kategori === selectedCategory;
  });

  return (
    <div className="min-h-screen ">
      <div className="mb-12">
        <Navbar></Navbar>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-4">
            <Leaf className="w-4 h-4 mr-2" />
            Kekayaan Alam Desa
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Sumber Daya Alam
            <span className="block text-green-600">{data.nama}</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Pemberdayaan Masyarakat Tani Melalui Sistem Informasi Terpadu untuk
            Peningkatkan Produktivitas dan Keberlanjutan Pengelolaan Kelapa
            Sawit
          </p>
        </div>

        {/* Filter Kategori */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex items-center gap-2">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={
                    selectedCategory === category ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid Data */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredData.map((item) => {
            const IconComponent =
              categoryIcons[item.kategori as keyof typeof categoryIcons] ||
              Leaf;

            return (
              <Link
                href={`/sumber-daya-alam/${item.id}`}
                key={item.id}
                className="block"
              >
                <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden cursor-pointer">
                  <div className="aspect-video relative overflow-hidden">
                    <Image
                      src={item.gambar || "/placeholder.svg"}
                      alt={item.nama}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge
                        className={
                          statusColors[
                            item.status as keyof typeof statusColors
                          ] || "bg-gray-100 text-gray-800"
                        }
                      >
                        {item.status}
                      </Badge>
                      <Badge
                        className={
                          potensiColors[
                            item.potensi as keyof typeof potensiColors
                          ] || "bg-gray-100 text-gray-800"
                        }
                      >
                        Potensi {item.potensi}
                      </Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <Badge variant="outline" className="text-xs">
                          {item.kategori}
                        </Badge>
                      </div>
                    </div>
                    <CardTitle className="text-2xl">{item.nama}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="w-4 h-4" />
                      {item.lokasi}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <p className="text-gray-600 leading-relaxed">
                      {item.deskripsi}
                    </p>

                    {/* Status Indicator */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center gap-2">
                        {item.status.includes("Aktif") ||
                        item.status.includes("Produktif") ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-yellow-500" />
                        )}
                        <span className="text-sm font-medium text-gray-700">
                          Status: {item.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-blue-600 font-medium">
                          Potensi {item.potensi}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Tidak ada hasil ditemukan
            </h3>
            <p className="text-gray-600">Coba ubah filter kategori</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">
            Mari Lestarikan Sumber Daya Alam Kita
          </h2>
          <p className="text-xl mb-6 max-w-2xl mx-auto">
            Setiap sumber daya alam adalah amanah yang harus kita jaga bersama
            untuk generasi mendatang
          </p>
        </div>
      </div>
    </div>
  );
}
