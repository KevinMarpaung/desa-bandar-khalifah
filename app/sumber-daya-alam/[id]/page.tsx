"use client";

import React from "react";
import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Leaf,
  TreePine,
  MapPin,
  Users,
  TrendingUp,
  BookOpen,
  Calculator,
  MessageCircle,
  ArrowLeft,
  Play,
  BarChart3,
  Calendar,
  Truck,
  Factory,
  Scissors,
  Droplets,
  Sprout,
  ShoppingCart,
  FileText,
  Clock,
} from "lucide-react";
import { Navbar } from "@/components/navbar";

const categoryIcons = {
  Perkebunan: TreePine,
  Pertanian: Leaf,
};

// Specific features for each commodity
const getFeaturesByResourceId = (resourceId: string) => {
  const baseFeatures = [
    {
      id: "konsultasi",
      title: "Konsultasi Ahli",
      description: "Dapatkan saran ahli untuk pengelolaan optimal",
      icon: MessageCircle,
      color: "bg-blue-100 text-blue-600",
      href: `/sumber-daya-alam/${resourceId}/konsultasi`,
    },
    {
      id: "monitoring",
      title: "Monitoring",
      description: "Pantau kondisi dan perkembangan secara real-time",
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
      href: `/sumber-daya-alam/${resourceId}/monitoring`,
    },
    {
      id: "kalkulator",
      title: "Kalkulator Potensi",
      description: "Hitung estimasi hasil dan potensi ekonomi",
      icon: Calculator,
      color: "bg-orange-100 text-orange-600",
      href: `/sumber-daya-alam/${resourceId}/kalkulator`,
    },
  ];

  switch (resourceId) {
    case "sawit":
      return [
        ...baseFeatures,
        {
          id: "panen",
          title: "Jadwal Panen",
          description: "Kelola jadwal panen TBS optimal setiap 10-15 hari",
          icon: Calendar,
          color: "bg-green-100 text-green-600",
          href: `/sumber-daya-alam/${resourceId}/panen`,
        },
        {
          id: "pabrik",
          title: "Pabrik Kelapa Sawit (PKS)",
          description: "Informasi dan kontak pabrik pengolahan terdekat",
          icon: Factory,
          color: "bg-red-100 text-red-600",
          href: `/sumber-daya-alam/${resourceId}/pabrik`,
        },
        {
          id: "harga",
          title: "Harga TBS Harian",
          description: "Pantau harga TBS terkini dari berbagai pabrik",
          icon: BarChart3,
          color: "bg-yellow-100 text-yellow-600",
          href: `/sumber-daya-alam/${resourceId}/harga`,
        },
        {
          id: "transportasi",
          title: "Logistik & Transportasi",
          description: "Koordinasi pengangkutan TBS ke pabrik",
          icon: Truck,
          color: "bg-indigo-100 text-indigo-600",
          href: `/sumber-daya-alam/${resourceId}/transportasi`,
        },
        {
          id: "panduan",
          title: "Panduan Budidaya",
          description: "Teknik budidaya sawit dari tanam hingga panen",
          icon: BookOpen,
          color: "bg-teal-100 text-teal-600",
          href: `/sumber-daya-alam/${resourceId}/panduan`,
        },
      ];

    case "karet":
      return [
        ...baseFeatures,
        {
          id: "sadap",
          title: "Jadwal Penyadapan",
          description: "Kelola jadwal sadap harian dan rotasi panel",
          icon: Scissors,
          color: "bg-green-100 text-green-600",
          href: `/sumber-daya-alam/${resourceId}/sadap`,
        },
        {
          id: "lateks",
          title: "Kualitas Lateks",
          description: "Monitor kualitas dan kadar karet kering (KKK)",
          icon: Droplets,
          color: "bg-blue-100 text-blue-600",
          href: `/sumber-daya-alam/${resourceId}/lateks`,
        },
        {
          id: "harga",
          title: "Harga Karet Harian",
          description: "Pantau harga karet lokal dan internasional",
          icon: BarChart3,
          color: "bg-yellow-100 text-yellow-600",
          href: `/sumber-daya-alam/${resourceId}/harga`,
        },
        {
          id: "pengolahan",
          title: "Pengolahan Lateks",
          description: "Teknik pengolahan lateks menjadi sheet dan crepe",
          icon: Factory,
          color: "bg-red-100 text-red-600",
          href: `/sumber-daya-alam/${resourceId}/pengolahan`,
        },
        {
          id: "panduan",
          title: "Panduan Budidaya",
          description: "Teknik budidaya karet dan perawatan tanaman",
          icon: BookOpen,
          color: "bg-teal-100 text-teal-600",
          href: `/sumber-daya-alam/${resourceId}/panduan`,
        },
      ];

    case "palawija":
      return [
        ...baseFeatures,
        {
          id: "rotasi",
          title: "Rotasi Tanaman",
          description: "Kelola rotasi jagung, kedelai, kacang tanah, ubi",
          icon: Sprout,
          color: "bg-green-100 text-green-600",
          href: `/sumber-daya-alam/${resourceId}/rotasi`,
        },
        {
          id: "musim",
          title: "Kalender Tanam",
          description: "Jadwal tanam optimal berdasarkan musim",
          icon: Calendar,
          color: "bg-blue-100 text-blue-600",
          href: `/sumber-daya-alam/${resourceId}/musim`,
        },
        {
          id: "harga",
          title: "Harga Komoditas",
          description: "Pantau harga jagung, kedelai, kacang tanah, ubi",
          icon: BarChart3,
          color: "bg-yellow-100 text-yellow-600",
          href: `/sumber-daya-alam/${resourceId}/harga`,
        },
        {
          id: "pasar",
          title: "Akses Pasar",
          description: "Informasi pasar dan pembeli komoditas palawija",
          icon: ShoppingCart,
          color: "bg-purple-100 text-purple-600",
          href: `/sumber-daya-alam/${resourceId}/pasar`,
        },
        {
          id: "panduan",
          title: "Panduan Budidaya",
          description: "Teknik budidaya palawija dan pengelolaan lahan",
          icon: BookOpen,
          color: "bg-teal-100 text-teal-600",
          href: `/sumber-daya-alam/${resourceId}/panduan`,
        },
      ];

    default:
      return baseFeatures;
  }
};

export default function SumberDayaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === id);

  if (!sumberDaya) {
    notFound();
  }

  const IconComponent =
    categoryIcons[sumberDaya.kategori as keyof typeof categoryIcons] || Leaf;
  const features = getFeaturesByResourceId(id);

  // Get commodity specific info
  const getCommodityInfo = (resourceId: string) => {
    switch (resourceId) {
      case "sawit":
        return {
          title: "Sawit    ",
          subtitle:
            "Platform digital sawit yang modern, ramah, dan mudah diakses",
          description:
            "Pemberdayaan Masyarakat Tani Melalui Sistem Informasi Terpadu untuk Peningkatkan Produktivitas dan Keberlanjutan Pengelolaan Kelapa Sawit",
          stats: [
            {
              label: "Produktivitas",
              value: "20 ton TBS/ha/tahun",
              icon: TrendingUp,
            },
            { label: "Siklus Panen", value: "10-15 hari", icon: Clock },
            { label: "Umur Produktif", value: "25+ tahun", icon: Calendar },
            {
              label: "Harga Rata-rata",
              value: "Rp 1.500/kg TBS",
              icon: BarChart3,
            },
          ],
        };
      case "karet":
        return {
          title: "Karently",
          subtitle:
            "Sistem informasi karet digital yang mudah diakses kapan saja.",
          description: "Karently – Cerdas Mengelola Perkebunan Karet",
          stats: [
            {
              label: "Produktivitas",
              value: "1.8 ton/ha/tahun",
              icon: TrendingUp,
            },
            { label: "Sadap Harian", value: "Pagi hari", icon: Clock },
            { label: "Umur Produktif", value: "30+ tahun", icon: Calendar },
            {
              label: "Harga Rata-rata",
              value: "Rp 15.000/kg",
              icon: BarChart3,
            },
          ],
        };
      case "palawija":
        return {
          title: "Palawija",
          subtitle: "Diversifikasi Pangan Berkelanjutan",
          description:
            "Kelola rotasi tanaman palawija untuk ketahanan pangan dan ekonomi",
          stats: [
            { label: "Produktivitas", value: "3.5 ton/ha", icon: TrendingUp },
            { label: "Siklus Tanam", value: "3-4 bulan", icon: Clock },
            { label: "Jenis Tanaman", value: "4 komoditas", icon: Sprout },
            { label: "Harga Rata-rata", value: "Rp 6.500/kg", icon: BarChart3 },
          ],
        };
      default:
        return {
          title: sumberDaya.nama,
          subtitle: "Sumber Daya Alam",
          description: sumberDaya.deskripsi,
          stats: [],
        };
    }
  };

  const commodityInfo = getCommodityInfo(id);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-600 via-green-900 to-black text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-green-700/90 to-transparent"></div>

        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src={sumberDaya.gambar || "/placeholder.svg?height=600&width=1200"}
            alt={sumberDaya.nama}
            fill
            className="object-cover opacity-30"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-17">
          <div className="flex items-center gap-4 mb-6">
            <Link href="/">
              <Button
                variant="outline"
                size="sm"
                className="text-white border-white/30 hover:bg-white/10 bg-transparent"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali
              </Button>
            </Link>
            <Badge className="bg-white/20 text-white border-white/30">
              {sumberDaya.kategori}
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <MapPin className="w-4 h-4" />
                  {sumberDaya.lokasi}
                </div>
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold mb-2">
                {commodityInfo.title}
              </h1>
              <p className="text-xl text-blue-200 mb-6">
                {commodityInfo.subtitle}
              </p>
              <p className=" text-white shadow font-bold text-2xl mb-8 leading-relaxed">
                {commodityInfo.description}
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-white text-green-600 hover:bg-green-50"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Mulai Kelola
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-white border-white/30 hover:bg-white/10 bg-transparent"
                >
                  <BookOpen className="w-5 h-5 mr-2" />
                  Pelajari Lebih Lanjut
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              {commodityInfo.stats.map((stat, index) => {
                const StatIcon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <StatIcon className="w-5 h-5 text-white" />
                      <span className="text-sm text-white/80">
                        {stat.label}
                      </span>
                    </div>
                    <p className="text-lg font-bold text-white">{stat.value}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Fitur Pengelolaan {commodityInfo.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Akses berbagai fitur khusus yang dirancang untuk mengoptimalkan
            pengelolaan {commodityInfo.title.toLowerCase()} Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => {
            const FeatureIcon = feature.icon;
            return (
              <Link href={feature.href} key={feature.id}>
                <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-0 shadow-lg h-full">
                  <CardHeader className="text-center pb-4">
                    <div
                      className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <FeatureIcon className="w-8 h-8" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {feature.description}
                    </p>
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-green-50 group-hover:border-green-200 group-hover:text-green-600 transition-colors bg-transparent"
                    >
                      Akses Fitur →
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-white">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">
              Bergabung dengan Komunitas Petani {commodityInfo.title}
            </h3>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Dapatkan tips, berbagi pengalaman, dan akses informasi terkini
              dari sesama petani
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-green-600 hover:bg-green-50"
              >
                <Users className="w-5 h-5 mr-2" />
                Gabung Komunitas
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-white border-white/30 hover:bg-white/10 bg-transparent"
              >
                <FileText className="w-5 h-5 mr-2" />
                Lihat Panduan Lengkap
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
