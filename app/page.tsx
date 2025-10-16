"use client";

import { useDesa } from "@/lib/desa-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/animated-counter";
import { ImageCarousel } from "@/components/image-carousel";
import { AnimatedSection } from "@/components/animated-section";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Users,
  Building,
  Calendar,
  Phone,
  MapPin,
  Award,
  Leaf,
  Heart,
  Star,
  TrendingUp,
  Shield,
  Sparkles,
} from "lucide-react";

// Tambah import untuk komponen statistik
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/components/navbar";

export default function HomePage() {
  const { data } = useDesa();

  // Data untuk carousel hero
  const heroImages = [
    {
      id: "2",
      src: "/sawah.jpg",
      alt: "Kegiatan Gotong Royong Desa",
      title: "Semangat Gotong Royong",
      description:
        "Masyarakat yang bersatu dalam membangun desa yang lebih baik",
    },
    {
      id: "3",
      src: "/desa1.jpg",
      alt: "Infrastruktur Modern Desa",
      title: "Infrastruktur Modern",
      description:
        "Pembangunan berkelanjutan untuk masa depan yang lebih cerah",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar></Navbar>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10"></div>

        {/* Hero Carousel */}
        <div className="relative h-[80vh] min-h-[600px]">
          <ImageCarousel
            images={heroImages}
            autoPlay={true}
            interval={6000}
            showControls={true}
            showIndicators={true}
            className="h-full"
          />
        </div>

        {/* Hero Content Overlay */}
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <AnimatedSection animation="fade-up">
              <div className="mb-6">
                <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4 glass-effect">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Selamat Datang Di Website
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="zoom-in" delay={200}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-shadow">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-300 to-red-300 animate-gradient">
                  {data.nama}
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={400}>
              <p className="  text-2xl bg-clip-text  md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed text-shadow bg-black t animate-gradient rounded-md"></p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={600}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-green-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 hover-lift"
                >
                  <Link href="/profil">
                    <Award className="mr-2 w-5 h-5" />
                    Jelajahi Profil Desa
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-green-600 bg-transparent backdrop-blur-sm glass-effect"
                >
                  <Link href="/sumber-daya-alam">
                    <Leaf className="mr-2 w-5 h-5" />
                    Sumber Daya Alam
                  </Link>
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="animate-bounce-slow">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center glass-effect">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse-slow"></div>
            </div>
          </div>
        </div>
      </section>
      {/* Weather Widget Section */}

      {/* Quick Stats with Animation */}
      <AnimatedSection className="py-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <AnimatedSection animation="fade-up" delay={0}>
              <div className="text-center group hover:scale-105 transition-transform duration-300 hover-lift">
                <div className="bg-gradient-to-br from-green-100 to-green-200 dark:from-green-800 dark:to-green-700 w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow">
                  <Users className="w-10 h-10 text-green-600 dark:text-green-300" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  <AnimatedCounter end={data.jumlahPenduduk} />
                </h3>
                <p className="text-gray-600 dark:text-gray-300 font-medium">
                  Jiwa Penduduk
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <div className="text-center group hover:scale-105 transition-transform duration-300 hover-lift">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-800 dark:to-blue-700 w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow">
                  <Building className="w-10 h-10 text-blue-600 dark:text-blue-300" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  <AnimatedCounter end={data.layanan.length} />
                </h3>
                <p className="text-gray-600 dark:text-gray-300 font-medium">
                  Layanan Publik
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="text-center group hover:scale-105 transition-transform duration-300 hover-lift">
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-800 dark:to-purple-700 w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow">
                  <Calendar className="w-10 h-10 text-purple-600 dark:text-purple-300" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  <AnimatedCounter end={data.kegiatan.length} />+
                </h3>
                <p className="text-gray-600 dark:text-gray-300 font-medium">
                  Kegiatan Rutin
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <div className="text-center group hover:scale-105 transition-transform duration-300 hover-lift">
                <div className="bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-800 dark:to-orange-700 w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow">
                  <Leaf className="w-10 h-10 text-orange-600 dark:text-orange-300" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  <AnimatedCounter end={data.sumberDayaAlam.length} />
                </h3>
                <p className="text-gray-600 dark:text-gray-300 font-medium">
                  Sumber Daya Alam
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </AnimatedSection>

      {/* Village Statistics Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-blue-50 via-green-50 to-purple-50 dark:from-blue-900/20 dark:via-green-900/20 dark:to-purple-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded-full text-sm font-semibold mb-4">
              <TrendingUp className="w-4 h-4 mr-2" />
              Statistik Desa
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Data & Statistik
              <span className="block text-blue-600 dark:text-blue-400">
                {data.nama}
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Gambaran lengkap tentang kondisi demografis, ekonomi, dan
              pembangunan desa dalam angka
            </p>
          </div>

          {/* Main Statistics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Demographics */}
            <AnimatedSection animation="slide-right">
              <Card className="p-8 hover:shadow-xl transition-all duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover-lift">
                <CardHeader className="pb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                    </div>
                    <CardTitle className="text-2xl text-gray-900 dark:text-white">
                      Demografi Penduduk
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                      <h4 className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                        <AnimatedCounter
                          end={Math.floor(data.jumlahPenduduk * 0.52)}
                        />
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Laki-laki
                      </p>
                    </div>
                    <div className="text-center p-4 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                      <h4 className="text-3xl font-bold text-pink-600 dark:text-pink-400 mb-1">
                        <AnimatedCounter
                          end={Math.floor(data.jumlahPenduduk * 0.48)}
                        />
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Perempuan
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Anak-anak (0-17 tahun)
                      </span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        28%
                      </span>
                    </div>
                    <Progress value={28} className="h-2" />

                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Dewasa (18-59 tahun)
                      </span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        62%
                      </span>
                    </div>
                    <Progress value={62} className="h-2" />

                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Lansia (60+ tahun)
                      </span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        10%
                      </span>
                    </div>
                    <Progress value={10} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Education & Economy */}
            <AnimatedSection animation="slide-left">
              <Card className="p-8 hover:shadow-xl transition-all duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover-lift">
                <CardHeader className="pb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-800 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-300" />
                    </div>
                    <CardTitle className="text-2xl text-gray-900 dark:text-white">
                      Pendidikan & Ekonomi
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/30 rounded-lg">
                      <h4 className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
                        95%
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Tingkat Melek Huruf
                      </p>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg">
                      <h4 className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-1">
                        <AnimatedCounter
                          end={Math.floor(data.jumlahPenduduk * 0.68)}
                        />
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Usia Produktif
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Petani
                      </span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        45%
                      </span>
                    </div>
                    <Progress value={45} className="h-2" />

                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Pedagang
                      </span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        25%
                      </span>
                    </div>
                    <Progress value={25} className="h-2" />

                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        PNS/Swasta
                      </span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        20%
                      </span>
                    </div>
                    <Progress value={20} className="h-2" />

                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Lainnya
                      </span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        10%
                      </span>
                    </div>
                    <Progress value={10} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>

          {/* Infrastructure & Facilities */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: Building,
                value: 450,
                label: "Rumah Tangga",
                trend: "+2.5% dari tahun lalu",
                color: "blue",
              },
              {
                icon: Leaf,
                value: 50,
                label: "Hektar Sawah",
                trend: "Produktif",
                color: "green",
              },
              {
                icon: Heart,
                value: 98,
                label: "Akses Air Bersih",
                trend: "Sangat Baik",
                color: "purple",
                suffix: "%",
              },
              {
                icon: Shield,
                value: 100,
                label: "Akses Listrik",
                trend: "Terpenuhi",
                color: "orange",
                suffix: "%",
              },
            ].map((item, index) => (
              <AnimatedSection
                key={index}
                animation="fade-up"
                delay={index * 100}
              >
                <Card
                  className={`text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover-lift`}
                >
                  <div
                    className={`w-16 h-16 bg-${item.color}-100 dark:bg-${item.color}-800 rounded-full flex items-center justify-center mx-auto mb-4`}
                  >
                    <item.icon
                      className={`w-8 h-8 text-${item.color}-600 dark:text-${item.color}-300`}
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    <AnimatedCounter end={item.value} />
                    {item.suffix || ""}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 font-medium">
                    {item.label}
                  </p>
                  <div className="mt-3 text-xs text-green-600 dark:text-green-400 font-semibold">
                    ↗ {item.trend}
                  </div>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          {/* Development Progress */}
          <AnimatedSection animation="zoom-in">
            <Card className="p-8 bg-gradient-to-r from-green-600 to-blue-600 text-white hover-lift">
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-3xl font-bold mb-2">
                      Progress Pembangunan 2025
                    </CardTitle>
                    <p className="text-green-100">
                      Target pencapaian program pembangunan desa
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold">78%</div>
                    <div className="text-sm text-green-100">Tercapai</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    {[
                      { label: "Infrastruktur Jalan", value: 85 },
                      { label: "Fasilitas Kesehatan", value: 92 },
                      { label: "Program Pendidikan", value: 78 },
                    ].map((item, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">{item.label}</span>
                          <span className="font-bold">{item.value}%</span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-2">
                          <div
                            className="bg-white h-2 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${item.value}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6">
                    {[
                      { label: "Ekonomi Kreatif", value: 65 },
                      { label: "Digitalisasi Desa", value: 70 },
                      { label: "Lingkungan Hidup", value: 88 },
                    ].map((item, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">{item.label}</span>
                          <span className="font-bold">{item.value}%</span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-2">
                          <div
                            className="bg-white h-2 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${item.value}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-green-600 hover:bg-gray-100 hover-lift"
                  >
                    <Link href="/profil">
                      <Award className="mr-2 w-5 h-5" />
                      Lihat Detail Progress
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </AnimatedSection>
      {/* About Village Preview */}
      <AnimatedSection className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="slide-right">
              <div className="space-y-8">
                <div>
                  <div className="inline-flex items-center px-3 py-1 bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200 rounded-full text-sm font-semibold mb-4">
                    <Leaf className="w-4 h-4 mr-2" />
                    Tentang Desa Kami
                  </div>
                  <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                    Mengenal Lebih Dekat
                    <span className="block text-green-600 dark:text-green-400">
                      {data.nama}
                    </span>
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    Desa yang berdiri sejak tahun 1945 ini telah berkembang
                    menjadi komunitas yang harmonis, menggabungkan nilai-nilai
                    tradisional dengan kemajuan modern. Dengan penduduk lebih
                    dari{" "}
                    <AnimatedCounter
                      end={data.jumlahPenduduk}
                      className="font-bold text-green-600 dark:text-green-400"
                    />{" "}
                    jiwa, kami bangga menjadi bagian dari kemajuan daerah.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors hover-lift">
                    <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      Berkembang Pesat
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Infrastruktur modern
                    </p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors hover-lift">
                    <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      Gotong Royong
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Semangat kebersamaan
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Visi Kami:
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 italic bg-green-50 dark:bg-green-900/30 p-4 rounded-lg border-l-4 border-green-500">
                    {data.visi}
                  </p>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 hover-lift"
                >
                  <Link href="/profil">
                    <MapPin className="mr-2 w-5 h-5" />
                    Pelajari Sejarah Lengkap
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-left">
              <div className="relative">
                <div className="aspect-square relative overflow-hidden rounded-2xl shadow-2xl hover-lift">
                  <Image
                    src="/sawah1.jpg"
                    alt="Pemandangan Desa"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-2xl font-bold mb-2 text-shadow">
                      Keindahan Alam Desa
                    </h3>
                    <p className="text-sm opacity-90">
                      Panorama hijau yang menyejukkan mata dan hati
                    </p>
                  </div>
                </div>

                {/* Floating Cards */}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection className="py-16 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Misi Pembangunan Desa
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Empat pilar utama yang menjadi fokus pengembangan desa menuju masa
              depan yang lebih baik
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.misi.slice(0, 4).map((misi, index) => (
              <AnimatedSection
                key={index}
                animation="fade-up"
                delay={index * 100}
              >
                <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover-lift">
                  <CardHeader className="text-center">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                        index === 0
                          ? "bg-green-100 dark:bg-green-800"
                          : index === 1
                          ? "bg-blue-100 dark:bg-blue-800"
                          : index === 2
                          ? "bg-purple-100 dark:bg-purple-800"
                          : "bg-orange-100 dark:bg-orange-800"
                      }`}
                    >
                      <span className="text-2xl">
                        {index === 0
                          ? "🏛️"
                          : index === 1
                          ? "💰"
                          : index === 2
                          ? "🌿"
                          : "🤝"}
                      </span>
                    </div>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                        index === 0
                          ? "bg-green-500"
                          : index === 1
                          ? "bg-blue-500"
                          : index === 2
                          ? "bg-purple-500"
                          : "bg-orange-500"
                      }`}
                    >
                      <span className="text-white font-bold text-sm">
                        {index + 1}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {misi}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-green-200 dark:border-green-700 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/30 bg-transparent hover-lift"
            >
              <Link href="/profil">
                Lihat Struktur Organisasi
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>
      {/* Latest News */}
      <AnimatedSection className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Berita & Informasi Terkini
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl">
                Tetap update dengan perkembangan terbaru dan kegiatan menarik di
                desa kami
              </p>
            </div>
            <Button asChild className="mt-4 md:mt-0 hover-lift">
              <Link href="/berita">
                Semua Berita
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.berita.slice(0, 3).map((berita, index) => (
              <AnimatedSection
                key={berita.id}
                animation="fade-up"
                delay={index * 100}
              >
                <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group overflow-hidden hover-lift">
                  <Link href={`/berita/${berita.id}`}>
                    <div className="aspect-video relative overflow-hidden">
                      <Image
                        src={berita.gambar || "/placeholder.svg"}
                        alt={berita.judul}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold glass-effect">
                          Berita Utama
                        </span>
                      </div>
                    </div>
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(berita.tanggal).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </div>
                      <CardTitle className="line-clamp-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                        {berita.judul}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 dark:text-gray-300 line-clamp-3 mb-4">
                        {berita.konten}
                      </p>
                      <div className="flex items-center text-green-600 dark:text-green-400 text-sm font-medium group-hover:gap-3 transition-all">
                        <span>Baca selengkapnya</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </AnimatedSection>
      {/* Services Preview */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-gray-900 via-green-900 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] opacity-10 bg-cover bg-center"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4 glass-effect">
              <Shield className="w-4 h-4 mr-2" />
              Layanan Prima
            </div>
            <h2 className="text-4xl font-bold mb-4 text-shadow">
              Layanan Unggulan Desa
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Kemudahan akses layanan administrasi untuk semua kebutuhan warga
              desa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.layanan.slice(0, 3).map((layanan, index) => (
              <AnimatedSection
                key={layanan.id}
                animation="fade-up"
                delay={index * 100}
              >
                <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 transition-all duration-300 hover:scale-105 glass-effect hover-lift">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-blue-500 rounded-xl flex items-center justify-center">
                        <span className="text-2xl">
                          {index === 0 ? "📄" : index === 1 ? "💼" : "🏠"}
                        </span>
                      </div>
                      <div>
                        <CardTitle className="text-xl text-white">
                          {layanan.nama}
                        </CardTitle>
                        <div className="flex items-center gap-1 mt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className="w-3 h-3 fill-yellow-400 text-yellow-400"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-300">{layanan.deskripsi}</p>
                    <div>
                      <p className="font-semibold text-sm mb-2 text-green-300">
                        Persyaratan:
                      </p>
                      <ul className="space-y-1">
                        {layanan.persyaratan.slice(0, 2).map((syarat, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-2 text-sm text-gray-300"
                          >
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                            {syarat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-white text-gray-900 hover:bg-gray-100 hover-lift"
            >
              <Link href="/layanan">
                <Building className="mr-2 w-5 h-5" />
                Jelajahi Semua Layanan
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>
      {/* Call to Action */}
      <AnimatedSection className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white animate-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-shadow">
              Mari Bersama Membangun Desa yang Lebih Baik
            </h2>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              Kontribusi Anda sangat berarti untuk kemajuan desa. Mari
              berpartisipasi aktif dalam setiap kegiatan dan pembangunan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                asChild
                size="lg"
                className="bg-white text-green-600 hover:bg-gray-100 hover-lift"
              >
                <Link href="/kontak">
                  <Phone className="mr-2 w-5 h-5" />
                  Hubungi Kami
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-green-600 bg-transparent glass-effect hover-lift"
              >
                <Link href="/sumber-daya-alam">
                  <Leaf className="mr-2 w-5 h-5" />
                  Lihat Sumber Daya Alam
                </Link>
              </Button>
            </div>
            <div className="inline-flex  backdrop-blur-sm rounded-full text-sm font-medium glass-effect ">
              <p className="flex p-1">
                Dibuat Dengan
                <Heart className="w-4 h-4 mx-5" />
                Untuk Desa Bandar Khalifah
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
