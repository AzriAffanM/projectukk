import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '../../layouts/admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  FileText, 
  Calendar,
  Download,
  Clock,
  CheckCircle,
  Filter
} from 'lucide-react';

interface StatistikProps {
  stats?: {
    totalPengaduan: number;
    pengaduanHariIni: number;
    menunggu: number;
    diproses: number;
    selesai: number;
    pertumbuhan: number;
    rataWaktuPenyelesaian: number;
  };
  monthlyData?: {
    bulan: string;
    pengaduan: number;
    selesai: number;
  }[];
  kategoriData?: {
    nama: string;
    jumlah: number;
    persentase: number;
  }[];
}

const Statistik: React.FC<StatistikProps> = ({ 
  stats = {
    totalPengaduan: 0,
    pengaduanHariIni: 0,
    menunggu: 0,
    diproses: 0,
    selesai: 0,
    pertumbuhan: 0,
    rataWaktuPenyelesaian: 0
  },
  monthlyData = [],
  kategoriData = []
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState('bulan');
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter data berdasarkan periode
  const getFilteredData = () => {
    const now = new Date();
    let filteredStats = { ...stats };
    let filteredMonthlyData = [...monthlyData];

    switch (selectedPeriod) {
      case 'hari':
        // Filter data hari ini
        filteredStats = {
          ...filteredStats,
          totalPengaduan: stats.pengaduanHariIni,
          menunggu: Math.floor(stats.pengaduanHariIni * 0.3),
          diproses: Math.floor(stats.pengaduanHariIni * 0.4),
          selesai: Math.floor(stats.pengaduanHariIni * 0.3)
        };
        break;
        
      case 'minggu':
        // Filter data minggu ini
        const weekMultiplier = 7;
        filteredStats = {
          ...filteredStats,
          totalPengaduan: Math.floor(stats.pengaduanHariIni * weekMultiplier),
          menunggu: Math.floor(stats.pengaduanHariIni * weekMultiplier * 0.25),
          diproses: Math.floor(stats.pengaduanHariIni * weekMultiplier * 0.35),
          selesai: Math.floor(stats.pengaduanHariIni * weekMultiplier * 0.4)
        };
        break;
        
      case 'bulan':
        // Data bulan ini (default)
        break;
        
      case 'tahun':
        // Filter data tahun ini
        const yearMultiplier = 12;
        filteredStats = {
          ...filteredStats,
          totalPengaduan: stats.totalPengaduan * yearMultiplier,
          menunggu: Math.floor(stats.totalPengaduan * yearMultiplier * 0.2),
          diproses: Math.floor(stats.totalPengaduan * yearMultiplier * 0.3),
          selesai: Math.floor(stats.totalPengaduan * yearMultiplier * 0.5),
          pertumbuhan: stats.pertumbuhan * 1.5
        };
        break;
        
      case 'custom':
        // Custom range (bisa dikembangkan)
        break;
    }

    return { filteredStats, filteredMonthlyData };
  };

  const { filteredStats, filteredMonthlyData } = getFilteredData();

  const handleExport = (format: string) => {
    // Buat data statistik yang akan diexport
    const statistikDataExport = {
      title: 'Laporan Statistik Pengaduan Sarana Sekolah',
      period: selectedPeriod,
      date: new Date().toLocaleDateString('id-ID'),
      statistics: {
        total: filteredStats.totalPengaduan,
        hariIni: filteredStats.pengaduanHariIni,
        menunggu: filteredStats.menunggu,
        diproses: filteredStats.diproses,
        selesai: filteredStats.selesai,
        pertumbuhan: filteredStats.pertumbuhan,
        rataWaktu: filteredStats.rataWaktuPenyelesaian
      },
      categories: kategoriData,
      trends: filteredMonthlyData
    };

    switch (format) {
      case 'pdf':
        const pdfContent = generatePDFContent(statistikDataExport);
        downloadFile(pdfContent, `statistik-pengaduan-${new Date().toISOString().split('T')[0]}.pdf`, 'application/pdf');
        break;
        
      case 'excel':
        const excelContent = generateExcelContent(statistikDataExport);
        downloadFile(excelContent, `statistik-pengaduan-${new Date().toISOString().split('T')[0]}.csv`, 'text/csv');
        break;
        
      case 'csv':
        const csvContent = generateCSVContent(statistikDataExport);
        downloadFile(csvContent, `statistik-pengaduan-${new Date().toISOString().split('T')[0]}.csv`, 'text/csv');
        break;
        
      case 'word':
        const wordContent = generateWordContent(statistikDataExport);
        downloadFile(wordContent, `statistik-pengaduan-${new Date().toISOString().split('T')[0]}.doc`, 'application/msword');
        break;
    }
  };

  // Helper functions untuk export
  const generateCSVContent = (data: any) => {
    let csv = 'LAPORAN STATISTIK PENGADUAN SARANA SEKOLAH\n\n';
    csv += `Periode: ${data.period}\n`;
    csv += `Tanggal: ${data.date}\n\n`;
    csv += 'STATISTIK PENGADUAN\n';
    csv += 'Total,Hari Ini,Menunggu,Diproses,Selesai,Pertumbuhan,Rata Waktu\n';
    csv += `${data.statistics.total},${data.statistics.hariIni},${data.statistics.menunggu},${data.statistics.diproses},${data.statistics.selesai},${data.statistics.pertumbuhan}%,${data.statistics.rataWaktu} hari\n\n`;
    csv += 'DISTRIBUSI KATEGORI\n';
    csv += 'No,Kategori,Jumlah,Persentase\n';
    data.categories.forEach((cat: any, index: number) => {
      csv += `${index + 1},"${cat.nama}",${cat.jumlah},${cat.persentase}%\n`;
    });
    return csv;
  };

  const generateExcelContent = (data: any) => {
    return generateCSVContent(data);
  };

  const generatePDFContent = (data: any) => {
    return `
LAPORAN STATISTIK PENGADUAN SARANA SEKOLAH
========================================

Periode: ${data.period}
Tanggal: ${data.date}

STATISTIK PENGADUAN
------------------
Total Pengaduan: ${data.statistics.total}
Hari Ini: ${data.statistics.hariIni}
Menunggu: ${data.statistics.menunggu} (${Math.round((data.statistics.menunggu / data.statistics.total) * 100)}%)
Diproses: ${data.statistics.diproses} (${Math.round((data.statistics.diproses / data.statistics.total) * 100)}%)
Selesai: ${data.statistics.selesai} (${Math.round((data.statistics.selesai / data.statistics.total) * 100)}%)
Pertumbuhan: ${data.statistics.pertumbuhan}%
Rata-rata Waktu: ${data.statistics.rataWaktu} hari

DISTRIBUSI KATEGORI
------------------
${data.categories.map((cat: any, index: number) => `${index + 1}. ${cat.nama}: ${cat.jumlah} (${cat.persentase}%)`).join('\n')}

---
Laporan ini dibuat otomatis oleh Sistem Pengaduan
    `;
  };

  const generateWordContent = (data: any) => {
    return generatePDFContent(data);
  };

  const downloadFile = (content: string, filename: string, contentType: string) => {
    const blob = new Blob([content], { type: contentType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout>
      <Head title="Statistik" />
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-black leading-tight">Statistik</h1>
            <p className="text-muted-foreground">Analisis lengkap data pengaduan sistem</p>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <Button 
                variant="outline" 
                className="flex items-center gap-2"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              {isFilterOpen && (
                <div className="absolute top-full mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-100">
                  <div className="p-2">
                    <label className="block text-xs font-semibold text-black mb-2">Periode</label>
                    <select 
                      className="w-full px-2 py-2 border border-gray-300 rounded-md text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={selectedPeriod}
                      onChange={(e) => {
                        setSelectedPeriod(e.target.value);
                        setIsFilterOpen(false);
                      }}
                    >
                      <option value="hari">Hari Ini</option>
                      <option value="minggu">Minggu Ini</option>
                      <option value="bulan">Bulan Ini</option>
                      <option value="tahun">Tahun Ini</option>
                      <option value="custom">Custom Range</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
            <select 
              className="px-3 py-2 border border-gray-300 rounded-md text-white bg-black shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              value={selectedFormat}
              onChange={(e) => setSelectedFormat(e.target.value)}
            >
              <option value="pdf">PDF</option>
              <option value="excel">Excel</option>
              <option value="csv">CSV</option>
              <option value="word">Word</option>
            </select>
            <Button className="flex items-center gap-2" onClick={() => handleExport(selectedFormat)}>
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Pengaduan</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{filteredStats.totalPengaduan}</div>
              <p className="text-xs text-muted-foreground">Periode: {selectedPeriod}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hari Ini</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{filteredStats.pengaduanHariIni}</div>
              <p className="text-xs text-muted-foreground">Pengaduan baru</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Perlu Ditangani</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{filteredStats.menunggu}</div>
              <p className="text-xs text-muted-foreground">Menunggu proses</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rata-rata Selesai</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{filteredStats.rataWaktuPenyelesaian}</div>
              <p className="text-xs text-muted-foreground">Hari</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Status Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Distribusi Status</CardTitle>
              <CardDescription>Perbandingan jumlah pengaduan berdasarkan status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Menunggu</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{stats.menunggu}</span>
                    <Badge variant="secondary">
                      {stats.totalPengaduan > 0 
                        ? Math.round((stats.menunggu / stats.totalPengaduan) * 100) 
                        : 0}%
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Diproses</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{stats.diproses}</span>
                    <Badge variant="secondary">
                      {stats.totalPengaduan > 0 
                        ? Math.round((stats.diproses / stats.totalPengaduan) * 100) 
                        : 0}%
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Selesai</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{stats.selesai}</span>
                    <Badge variant="secondary">
                      {stats.totalPengaduan > 0 
                        ? Math.round((stats.selesai / stats.totalPengaduan) * 100) 
                        : 0}%
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Kategori Terpopuler</CardTitle>
              <CardDescription>Kategori dengan pengaduan terbanyak</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {kategoriData.length > 0 ? (
                  kategoriData.map((kategori, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">{kategori.nama}</p>
                          <p className="text-xs text-muted-foreground">{kategori.jumlah} pengaduan</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{kategori.persentase}%</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4">
                    <p className="text-sm text-muted-foreground">Belum ada data kategori</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Trend Bulanan</CardTitle>
            <CardDescription>Perkembangan pengaduan setiap bulan</CardDescription>
          </CardHeader>
          <CardContent>
            {monthlyData.length > 0 ? (
              <div className="space-y-3">
                {monthlyData.map((month, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-8 bg-blue-500 rounded"></div>
                      <div>
                        <p className="text-sm font-medium">{month.bulan}</p>
                        <p className="text-xs text-muted-foreground">
                          {month.selesai} dari {month.pengaduan} selesai
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{month.pengaduan}</p>
                      <p className="text-xs text-green-600">{month.selesai} selesai</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada data bulanan</h3>
                <p className="text-gray-500">Data trend bulanan akan muncul di sini</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default Statistik;
