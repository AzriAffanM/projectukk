import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '../../layouts/admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  FileSpreadsheet,
  Printer,
  CheckCircle,
  Clock
} from 'lucide-react';

interface LaporanData {
  total_pengaduan: number;
  selesai: number;
  diproses: number;
  menunggu: number;
  pengaduan_hari_ini: number;
  pertumbuhan_bulanan: number;
  rata_waktu_selesai: number;
  kategori_teratas: Array<{
    nama: string;
    jumlah: number;
    persentase: number;
  }>;
  trend_bulanan: Array<{
    bulan: string;
    pengaduan: number;
    selesai: number;
  }>;
}

// ✅ Harusnya
interface Props {
  laporanData: LaporanData;
  kategoriList: Array<{ id_kategori: number; nama_kategori: string }>;
}

const Laporan: React.FC<Props> = ({ laporanData, kategoriList }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('bulan');
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedKategori, setSelectedKategori] = useState('all');

  // Debug: Log data yang diterima
  console.log('Laporan Data:', laporanData);
  console.log('Kategori Teratas:', laporanData.kategori_teratas);
  console.log('Type of kategori_teratas:', typeof laporanData.kategori_teratas);
  console.log('Length of kategori_teratas:', laporanData.kategori_teratas?.length);
  
  // Debug: Log semua props
  console.log('All Props:', { laporanData });

  const handleExport = (format: string) => {
    // Buat data laporan yang akan diexport
    const laporanDataExport = {
      title: 'Laporan Pengaduan Sarana Sekolah',
      period: selectedPeriod,
      date: new Date().toLocaleDateString('id-ID'),
      statistics: {
        total: laporanData.total_pengaduan,
        selesai: laporanData.selesai,
        diproses: laporanData.diproses,
        menunggu: laporanData.menunggu,
        pertumbuhan: laporanData.pertumbuhan_bulanan,
        rataWaktu: laporanData.rata_waktu_selesai
      },
      categories: laporanData.kategori_teratas,
      trends: laporanData.trend_bulanan
    };

    switch (format) {
      case 'pdf':
        // Download sebagai PDF (simulasi)
        const pdfContent = generatePDFContent(laporanDataExport);
        downloadFile(pdfContent, `laporan-pengaduan-${new Date().toISOString().split('T')[0]}.pdf`, 'application/pdf');
        break;
        
      case 'excel':
        // Download sebagai Excel (simulasi)
        const excelContent = generateExcelContent(laporanDataExport);
        downloadFile(excelContent, `laporan-pengaduan-${new Date().toISOString().split('T')[0]}.csv`, 'text/csv');
        break;
        
      case 'csv':
        // Download sebagai CSV
        const csvContent = generateCSVContent(laporanDataExport);
        downloadFile(csvContent, `laporan-pengaduan-${new Date().toISOString().split('T')[0]}.csv`, 'text/csv');
        break;
        
      case 'word':
        // Download sebagai Word (simulasi)
        const wordContent = generateWordContent(laporanDataExport);
        downloadFile(wordContent, `laporan-pengaduan-${new Date().toISOString().split('T')[0]}.doc`, 'application/msword');
        break;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Helper functions untuk export
  const generateCSVContent = (data: any) => {
    let csv = 'Laporan Pengaduan Sarana Sekolah\n\n';
    csv += `Periode: ${data.period}\n`;
    csv += `Tanggal: ${data.date}\n\n`;
    csv += 'STATISTIK\n';
    csv += 'Total,Selesai,Diproses,Menunggu,Pertumbuhan,Rata Waktu\n';
    csv += `${data.statistics.total},${data.statistics.selesai},${data.statistics.diproses},${data.statistics.menunggu},${data.statistics.pertumbuhan}%,${data.statistics.rataWaktu} hari\n\n`;
    csv += 'KATEGORI TERPOPULER\n';
    csv += 'No,Kategori,Jumlah,Persentase\n';
    data.categories.forEach((cat: any, index: number) => {
      csv += `${index + 1},"${cat.nama}",${cat.jumlah},${cat.persentase}%\n`;
    });
    return csv;
  };

  const generateExcelContent = (data: any) => {
    // Simulasi Excel content (CSV format)
    return generateCSVContent(data);
  };

  const generatePDFContent = (data: any) => {
    // Simulasi PDF content
    return `
LAPORAN PENGADUAN SARANA SEKOLAH
================================

Periode: ${data.period}
Tanggal: ${data.date}

STATISTIK PENGADUAN
------------------
Total Pengaduan: ${data.statistics.total}
Selesai: ${data.statistics.selesai} (${Math.round((data.statistics.selesai / data.statistics.total) * 100)}%)
Diproses: ${data.statistics.diproses} (${Math.round((data.statistics.diproses / data.statistics.total) * 100)}%)
Menunggu: ${data.statistics.menunggu} (${Math.round((data.statistics.menunggu / data.statistics.total) * 100)}%)
Pertumbuhan Bulanan: ${data.statistics.pertumbuhan}%
Rata-rata Waktu Selesai: ${data.statistics.rataWaktu} hari

KATEGORI TERPOPULER
------------------
${data.categories.map((cat: any, index: number) => `${index + 1}. ${cat.nama}: ${cat.jumlah} (${cat.persentase}%)`).join('\n')}

---
Laporan ini dibuat otomatis oleh Sistem Pengaduan
    `;
  };

  const generateWordContent = (data: any) => {
    // Simulasi Word content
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
      <Head title="Laporan" />
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-black leading-tight">Laporan</h1>
            <p className="text-muted-foreground">Generate dan kelola laporan sistem pengaduan</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex items-center gap-2" onClick={handlePrint}>
              <Printer className="h-4 w-4" />
              Cetak
            </Button>
            <Button className="flex items-center gap-2" onClick={() => handleExport(selectedFormat)}>
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Filter Options */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filter Laporan
            </CardTitle>
            <CardDescription>Kustomisasi laporan yang ingin dibuat</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <label className="block text-sm font-medium mb-2">Periode</label>
                <select 
                  className="px-3 py-2 border border-gray-300 rounded-md text-white bg-black shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                >
                  <option value="hari">Hari Ini</option>
                  <option value="minggu">Minggu Ini</option>
                  <option value="bulan">Bulan Ini</option>
                  <option value="tahun">Tahun Ini</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Format Export</label>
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
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <select className="px-3 py-2 border border-gray-300 rounded-md text-white bg-black shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition">
                  <option value="all">Semua Status</option>
                  <option value="menunggu">Menunggu</option>
                  <option value="diproses">Diproses</option>
                  <option value="selesai">Selesai</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Kategori</label>
                <select className="px-3 py-2 border border-gray-300 rounded-md text-white bg-black shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition">
                <option value="all">Semua Kategori</option>
                {kategoriList.map((kat) => (
                    <option key={kat.id_kategori} value={kat.id_kategori}>
                        {kat.nama_kategori}
                    </option>
                ))}
            </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Pengaduan</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{laporanData.total_pengaduan}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                {laporanData.pertumbuhan_bulanan >= 0 ? (
                  <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1 text-red-500" />
                )}
                <span className={laporanData.pertumbuhan_bulanan >= 0 ? "text-green-600" : "text-red-600"}>
                  {Math.abs(laporanData.pertumbuhan_bulanan)}%
                </span>
                <span className="ml-1">dari bulan lalu</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tingkat Selesai</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {Math.round((laporanData.selesai / laporanData.total_pengaduan) * 100)}%
              </div>
              <p className="text-xs text-muted-foreground">{laporanData.selesai} dari {laporanData.total_pengaduan}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sedang Diproses</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{laporanData.diproses}</div>
              <p className="text-xs text-muted-foreground">Dalam proses penanganan</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rata-rata Selesai</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{laporanData.rata_waktu_selesai}</div>
              <p className="text-xs text-muted-foreground">Hari</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Status Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Distribusi Status
              </CardTitle>
              <CardDescription>Perbandingan pengaduan berdasarkan status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Selesai</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{laporanData.selesai}</span>
                    <Badge variant="secondary">
                      {Math.round((laporanData.selesai / laporanData.total_pengaduan) * 100)}%
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Diproses</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{laporanData.diproses}</span>
                    <Badge variant="secondary">
                      {Math.round((laporanData.diproses / laporanData.total_pengaduan) * 100)}%
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Menunggu</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{laporanData.menunggu}</span>
                    <Badge variant="secondary">
                      {Math.round((laporanData.menunggu / laporanData.total_pengaduan) * 100)}%
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Categories */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Kategori Terpopuler
              </CardTitle>
              <CardDescription>Kategori dengan pengaduan terbanyak</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {laporanData.kategori_teratas && laporanData.kategori_teratas.length > 0 ? (
                  laporanData.kategori_teratas.map((kategori, index) => (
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
                  <div className="text-center py-6 text-muted-foreground">
                    <BarChart3 className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Belum ada data kategori</p>
                    <p className="text-xs">Data akan muncul setelah ada pengaduan</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Trend Bulanan
            </CardTitle>
            <CardDescription>Perkembangan pengaduan setiap bulan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {laporanData.trend_bulanan.map((month, index) => (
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
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Aksi Cepat</CardTitle>
            <CardDescription>Generate laporan yang sering digunakan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <Button variant="outline" className="flex items-center justify-start gap-2 h-auto p-4">
                <FileSpreadsheet className="h-8 w-8 text-green-600" />
                <div className="text-left">
                  <p className="font-medium">Laporan Bulanan</p>
                  <p className="text-sm text-muted-foreground">Export data bulan ini</p>
                </div>
              </Button>
              <Button variant="outline" className="flex items-center justify-start gap-2 h-auto p-4">
                <PieChart className="h-8 w-8 text-blue-600" />
                <div className="text-left">
                  <p className="font-medium">Analisis Status</p>
                  <p className="text-sm text-muted-foreground">Grafik distribusi status</p>
                </div>
              </Button>
              <Button variant="outline" className="flex items-center justify-start gap-2 h-auto p-4">
                <BarChart3 className="h-8 w-8 text-orange-600" />
                <div className="text-left">
                  <p className="font-medium">Performa Kategori</p>
                  <p className="text-sm text-muted-foreground">Statistik per kategori</p>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default Laporan;
