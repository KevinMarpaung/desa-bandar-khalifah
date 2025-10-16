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
  TrendingUp,
  TrendingDown,
  Activity,
  AlertTriangle,
  CheckCircle,
  Calendar,
  BarChart3,
  LineChart,
  Eye,
} from "lucide-react";
import { Navbar } from "@/components/navbar";

const monitoringData = {
  currentStatus: "Baik",
  lastUpdate: "2 jam yang lalu",
  healthScore: 85,
  metrics: [
    {
      name: "Kondisi Umum",
      value: 85,
      change: +5,
      status: "good",
      unit: "%",
    },
    {
      name: "Produktivitas",
      value: 78,
      change: +12,
      status: "good",
      unit: "%",
    },
    {
      name: "Kelestarian",
      value: 92,
      change: -2,
      status: "warning",
      unit: "%",
    },
    {
      name: "Kualitas",
      value: 88,
      change: +8,
      status: "good",
      unit: "%",
    },
  ],
  alerts: [
    {
      id: "1",
      type: "warning",
      message: "Curah hujan di bawah normal bulan ini",
      time: "3 jam yang lalu",
    },
    {
      id: "2",
      type: "info",
      message: "Pemeliharaan rutin dijadwalkan minggu depan",
      time: "1 hari yang lalu",
    },
    {
      id: "3",
      type: "success",
      message: "Target produksi bulan ini tercapai 105%",
      time: "2 hari yang lalu",
    },
  ],
  recentActivities: [
    {
      id: "1",
      activity: "Inspeksi rutin dilakukan",
      user: "Tim Monitoring",
      time: "2 jam yang lalu",
      status: "completed",
    },
    {
      id: "2",
      activity: "Laporan bulanan dikirim",
      user: "Koordinator Desa",
      time: "1 hari yang lalu",
      status: "completed",
    },
    {
      id: "3",
      activity: "Pemeliharaan peralatan",
      user: "Tim Teknis",
      time: "3 hari yang lalu",
      status: "completed",
    },
  ],
};

export default function MonitoringPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);

  if (!sumberDaya) {
    notFound();
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "text-green-600";
      case "warning":
        return "text-yellow-600";
      case "danger":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      default:
        return <Activity className="w-4 h-4 text-blue-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href={`/sumber-daya/${params.id}`}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Monitoring {sumberDaya.nama}
            </h1>
            <p className="text-gray-600">
              Pantau kondisi dan perkembangan secara real-time
            </p>
          </div>
        </div>

        {/* Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Status Saat Ini</h3>
              <p className="text-2xl font-bold text-green-600">
                {monitoringData.currentStatus}
              </p>
              <p className="text-xs text-gray-500">
                Update: {monitoringData.lastUpdate}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Skor Kesehatan</h3>
              <p className="text-2xl font-bold text-blue-600">
                {monitoringData.healthScore}
              </p>
              <Progress
                value={monitoringData.healthScore}
                className="mt-2 h-2"
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Total Metrik</h3>
              <p className="text-2xl font-bold text-purple-600">
                {monitoringData.metrics.length}
              </p>
              <p className="text-xs text-gray-500">Parameter dipantau</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Alert Aktif</h3>
              <p className="text-2xl font-bold text-orange-600">
                {
                  monitoringData.alerts.filter(
                    (alert) => alert.type === "warning"
                  ).length
                }
              </p>
              <p className="text-xs text-gray-500">Perlu perhatian</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Metrics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChart className="w-5 h-5 text-blue-600" />
                  Metrik Kinerja
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {monitoringData.metrics.map((metric, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">
                          {metric.name}
                        </h4>
                        <div
                          className={`flex items-center gap-1 ${getStatusColor(
                            metric.status
                          )}`}
                        >
                          {metric.change > 0 ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          <span className="text-sm font-medium">
                            {metric.change > 0 ? "+" : ""}
                            {metric.change}%
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1">
                          <Progress value={metric.value} className="h-3" />
                        </div>
                        <span className="text-lg font-bold text-gray-900">
                          {metric.value}
                          {metric.unit}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-green-600" />
                  Aktivitas Terbaru
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monitoringData.recentActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          {activity.activity}
                        </p>
                        <p className="text-sm text-gray-600">
                          oleh {activity.user} • {activity.time}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className="bg-green-50 text-green-700"
                      >
                        Selesai
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  Notifikasi & Alert
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {monitoringData.alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="flex items-start gap-3 p-3 border rounded-lg"
                    >
                      {getAlertIcon(alert.type)}
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {alert.message}
                        </p>
                        <p className="text-xs text-gray-500">{alert.time}</p>
                      </div>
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
                <Button className="w-full bg-transparent" variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  Lihat Laporan Detail
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Analisis Tren
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Calendar className="w-4 h-4 mr-2" />
                  Jadwal Inspeksi
                </Button>
              </CardContent>
            </Card>

            {/* Resource Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Info Sumber Daya</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {sumberDaya.nama}
                  </p>
                  <p className="text-sm text-gray-600">{sumberDaya.lokasi}</p>
                </div>
                <div className="flex gap-2">
                  <Badge variant="outline">{sumberDaya.kategori}</Badge>
                  <Badge variant="outline">Potensi {sumberDaya.potensi}</Badge>
                </div>
                <p className="text-sm text-gray-600">{sumberDaya.status}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
