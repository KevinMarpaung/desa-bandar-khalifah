"use client";
import type React from "react";
import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Droplets,
  TrendingUp,
  BarChart3,
  CheckCircle,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { AlertTriangleIcon } from "lucide-react"; // Import AlertTriangleIcon

interface QualityTest {
  id: string;
  blok: string;
  tanggalTest: string;
  kkkPersen: number;
  kotoran: number;
  abu: number;
  nitrogen: number;
  ph: number;
  grade: string;
  status: string;
}

interface QualityStandard {
  min?: number;
  max?: number;
  optimal: number;
}

interface QualityStandards {
  kkk: QualityStandard & { min: number; max: number };
  kotoran: QualityStandard & { max: number };
  abu: QualityStandard & { max: number };
  nitrogen: QualityStandard & { max: number };
  ph: QualityStandard & { min: number; max: number };
}

const qualityData: QualityTest[] = [
  {
    id: "1",
    blok: "Blok A",
    tanggalTest: "2024-01-15",
    kkkPersen: 32.5,
    kotoran: 0.8,
    abu: 0.6,
    nitrogen: 0.4,
    ph: 6.8,
    grade: "A",
    status: "Excellent",
  },
  {
    id: "2",
    blok: "Blok B",
    tanggalTest: "2024-01-14",
    kkkPersen: 30.2,
    kotoran: 1.2,
    abu: 0.8,
    nitrogen: 0.5,
    ph: 6.5,
    grade: "B",
    status: "Good",
  },
  {
    id: "3",
    blok: "Blok C",
    tanggalTest: "2024-01-13",
    kkkPersen: 28.8,
    kotoran: 1.8,
    abu: 1.0,
    nitrogen: 0.6,
    ph: 6.2,
    grade: "C",
    status: "Fair",
  },
];

const standardKualitas: QualityStandards = {
  kkk: { min: 28, optimal: 32, max: 36 },
  kotoran: { max: 2.0, optimal: 1.0 },
  abu: { max: 1.5, optimal: 0.8 },
  nitrogen: { max: 0.8, optimal: 0.5 },
  ph: { min: 6.0, optimal: 6.8, max: 7.5 },
};

export default function LateksPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);

  if (!sumberDaya || params.id !== "karet") {
    notFound();
  }

  const getGradeColor = (grade: string): string => {
    switch (grade) {
      case "A":
        return "bg-green-100 text-green-800";
      case "B":
        return "bg-blue-100 text-blue-800";
      case "C":
        return "bg-yellow-100 text-yellow-800";
      case "D":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case "Excellent":
        return "bg-green-100 text-green-800";
      case "Good":
        return "bg-blue-100 text-blue-800";
      case "Fair":
        return "bg-yellow-100 text-yellow-800";
      case "Poor":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getQualityIcon = (status: string): React.ReactNode => {
    switch (status) {
      case "Excellent":
      case "Good":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "Fair":
        return <AlertTriangleIcon className="w-4 h-4 text-yellow-600" />; // Use AlertTriangleIcon
      case "Poor":
        return <AlertTriangleIcon className="w-4 h-4 text-red-600" />; // Use AlertTriangleIcon
      default:
        return <BarChart3 className="w-4 h-4 text-gray-600" />;
    }
  };

  const calculateQualityScore = (testData: QualityTest): number => {
    let score = 0;

    // KKK Score (40%)
    if (testData.kkkPersen >= standardKualitas.kkk.optimal) score += 40;
    else if (testData.kkkPersen >= standardKualitas.kkk.min) score += 30;
    else score += 20;

    // Kotoran Score (25%)
    if (testData.kotoran <= standardKualitas.kotoran.optimal) score += 25;
    else if (testData.kotoran <= standardKualitas.kotoran.max) score += 15;
    else score += 5;

    // Abu Score (20%)
    if (testData.abu <= standardKualitas.abu.optimal) score += 20;
    else if (testData.abu <= standardKualitas.abu.max) score += 12;
    else score += 5;

    // Nitrogen Score (10%)
    if (testData.nitrogen <= standardKualitas.nitrogen.optimal) score += 10;
    else if (testData.nitrogen <= standardKualitas.nitrogen.max) score += 6;
    else score += 2;

    // pH Score (5%)
    if (
      testData.ph >= standardKualitas.ph.min &&
      testData.ph <= standardKualitas.ph.max
    )
      score += 5;
    else score += 2;

    return Math.min(score, 100);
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
              Kualitas Lateks
            </h1>
            <p className="text-gray-600">
              Monitor kualitas dan kadar karet kering (KKK) lateks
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
                  <div className="text-2xl font-bold text-green-600">
                    {(
                      qualityData.reduce(
                        (acc, item) => acc + item.kkkPersen,
                        0
                      ) / qualityData.length
                    ).toFixed(1)}
                    %
                  </div>
                  <p className="text-sm text-gray-600">KKK Rata-rata</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {qualityData.filter((item) => item.grade === "A").length}
                  </div>
                  <p className="text-sm text-gray-600">Grade A</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    {(
                      qualityData.reduce((acc, item) => acc + item.kotoran, 0) /
                      qualityData.length
                    ).toFixed(1)}
                    %
                  </div>
                  <p className="text-sm text-gray-600">Kotoran Rata-rata</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {Math.round(
                      qualityData.reduce(
                        (acc, item) => acc + calculateQualityScore(item),
                        0
                      ) / qualityData.length
                    )}
                  </div>
                  <p className="text-sm text-gray-600">Skor Kualitas</p>
                </CardContent>
              </Card>
            </div>

            {/* Quality Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-blue-600" />
                  Hasil Test Kualitas Lateks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {qualityData.map((test) => {
                    const qualityScore = calculateQualityScore(test);

                    return (
                      <div
                        key={test.id}
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            {getQualityIcon(test.status)}
                            <div>
                              <h4 className="font-semibold text-gray-900">
                                {test.blok}
                              </h4>
                              <p className="text-sm text-gray-600">
                                Test: {test.tanggalTest}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getGradeColor(test.grade)}>
                              Grade {test.grade}
                            </Badge>
                            <Badge className={getStatusColor(test.status)}>
                              {test.status}
                            </Badge>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                          <div className="text-center p-3 bg-green-50 rounded-lg">
                            <p className="text-sm text-gray-600">KKK</p>
                            <p className="text-lg font-bold text-green-600">
                              {test.kkkPersen}%
                            </p>
                          </div>
                          <div className="text-center p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm text-gray-600">Kotoran</p>
                            <p className="text-lg font-bold text-blue-600">
                              {test.kotoran}%
                            </p>
                          </div>
                          <div className="text-center p-3 bg-yellow-50 rounded-lg">
                            <p className="text-sm text-gray-600">Abu</p>
                            <p className="text-lg font-bold text-yellow-600">
                              {test.abu}%
                            </p>
                          </div>
                          <div className="text-center p-3 bg-purple-50 rounded-lg">
                            <p className="text-sm text-gray-600">Nitrogen</p>
                            <p className="text-lg font-bold text-purple-600">
                              {test.nitrogen}%
                            </p>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600">pH</p>
                            <p className="text-lg font-bold text-gray-600">
                              {test.ph}
                            </p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Skor Kualitas</span>
                            <span>{qualityScore}/100</span>
                          </div>
                          <Progress value={qualityScore} className="h-2" />
                        </div>

                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-transparent"
                          >
                            <BarChart3 className="w-4 h-4 mr-1" />
                            Detail Analisis
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-transparent"
                          >
                            <TrendingUp className="w-4 h-4 mr-1" />
                            Tren Kualitas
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
            {/* Quality Standards */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Standar Kualitas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 border rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">
                      KKK (Kadar Karet Kering)
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Minimum: {standardKualitas.kkk.min}%</p>
                    <p>Optimal: {standardKualitas.kkk.optimal}%</p>
                    <p>Maksimum: {standardKualitas.kkk.max}%</p>
                  </div>
                </div>

                <div className="p-3 border rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Kotoran</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Optimal: ≤ {standardKualitas.kotoran.optimal}%</p>
                    <p>Maksimum: ≤ {standardKualitas.kotoran.max}%</p>
                  </div>
                </div>

                <div className="p-3 border rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">pH</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>
                      Range: {standardKualitas.ph.min} -{" "}
                      {standardKualitas.ph.max}
                    </p>
                    <p>Optimal: {standardKualitas.ph.optimal}</p>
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
                  <Droplets className="w-4 h-4 mr-2" />
                  Test Kualitas Baru
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Laporan Bulanan
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Analisis Tren
                </Button>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tips Kualitas Lateks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    🧪 Test kualitas setiap minggu
                  </p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    🧽 Jaga kebersihan alat sadap
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    ⏰ Proses lateks dalam 6 jam
                  </p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="text-sm text-purple-800">
                    🌡️ Kontrol suhu penyimpanan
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
