import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '../../layouts/admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUpIcon,
  Eye,
  Tag,
  Users,
  BarChart3
} from 'lucide-react';

interface DashboardStats {
  totalPengaduan: number;
  pengaduanHariIni: number;
  menunggu: number;
  diproses: number;
  selesai: number;
  ditolak: number;
  pertumbuhan: number;
  rataWaktuPenyelesaian: number;
}

interface RecentPengaduan {
  id: string;
  judul: string;
  kategori: string;
  status: string;
  prioritas: string;
  pelapor: string;
  tanggal: string;
}

interface TopKategori {
  nama: string;
  jumlah: number;
  persentase: number;
}

interface Props {
  stats: DashboardStats;
  recentPengaduan: RecentPengaduan[];
  topKategori: TopKategori[];
}

const Dashboard: React.FC<Props> = ({ stats, recentPengaduan, topKategori }) => {
  // Default values untuk mencegah undefined error
  const defaultStats: DashboardStats = {
    totalPengaduan: 0,
    pengaduanHariIni: 0,
    menunggu: 0,
    diproses: 0,
    selesai: 0,
    ditolak: 0,
    pertumbuhan: 0,
    rataWaktuPenyelesaian: 0
  };

  const safeStats = stats || defaultStats;
  const safeRecentPengaduan = recentPengaduan || [];
  const safeTopKategori = topKategori || [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'menunggu':
        return 'bg-yellow-100 text-yellow-800';
      case 'diproses':
        return 'bg-blue-100 text-blue-800';
      case 'selesai':
        return 'bg-green-100 text-green-800';
      case 'ditolak':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPrioritasColor = (prioritas: string) => {
    switch (prioritas) {
      case 'tinggi':
        return 'bg-red-100 text-red-800';
      case 'sedang':
        return 'bg-orange-100 text-orange-800';
      case 'rendah':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { 
      day: 'numeric', 
      month: 'short', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <AdminLayout title="Dashboard Admin" stats={stats}>
      <Head title="Dashboard Admin" />
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-black leading-tight">Dashboard Admin</h1>
            <p className="text-muted-foreground">
              Selamat datang di panel admin sistem pengaduan • {new Date().toLocaleDateString('id-ID', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Pengaduan</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{safeStats.totalPengaduan}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUpIcon className="h-3 w-3 mr-1 text-green-500" />
                <span className="text-green-600">{safeStats.pertumbuhan}%</span>
                <span className="ml-1">dari bulan lalu</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hari Ini</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{safeStats.pengaduanHariIni}</div>
              <p className="text-xs text-muted-foreground">Pengaduan baru</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Perlu Ditangani</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{safeStats.menunggu}</div>
              <p className="text-xs text-muted-foreground">Menunggu proses</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rata-rata Selesai</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{safeStats.rataWaktuPenyelesaian}</div>
              <p className="text-xs text-muted-foreground">hari</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Pengaduan */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Pengaduan Terbaru</CardTitle>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/admin/pengaduan">Lihat Semua</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {safeRecentPengaduan.map((pengaduan) => (
                    <div key={pengaduan.id} className="flex items-start justify-between p-4 border rounded-lg hover:bg-black">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge className={getStatusColor(pengaduan.status)}>
                            {pengaduan.status}
                          </Badge>
                          <Badge variant="outline" className={getPrioritasColor(pengaduan.prioritas)}>
                            {pengaduan.prioritas}
                          </Badge>
                        </div>
                        <h3 className="text-sm font-medium mb-1">{pengaduan.judul}</h3>
                        <div className="flex items-center text-xs text-muted-foreground space-x-4">
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {pengaduan.pelapor}
                          </span>
                          <span className="flex items-center">
                            <Tag className="h-3 w-3 mr-1" />
                            {pengaduan.kategori}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {formatDate(pengaduan.tanggal)}
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/admin/pengaduan/${pengaduan.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Top Kategori */}
            <Card>
              <CardHeader>
                <CardTitle>Kategori Teratas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {safeTopKategori.map((kategori, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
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
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Aksi Cepat</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="/admin/pengaduan?status=menunggu">
                      <AlertTriangle className="h-4 w-4 mr-2 text-yellow-600" />
                      <div className="text-left">
                        <p className="text-sm font-medium">Pengaduan Menunggu</p>
                        <p className="text-xs text-muted-foreground">{safeStats.menunggu} item</p>
                      </div>
                    </Link>
                  </Button>

                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="/admin/pengaduan?status=diproses">
                      <Clock className="h-4 w-4 mr-2 text-blue-600" />
                      <div className="text-left">
                        <p className="text-sm font-medium">Sedang Diproses</p>
                        <p className="text-xs text-muted-foreground">{safeStats.diproses} item</p>
                      </div>
                    </Link>
                  </Button>

                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="/admin/statistik">
                      <BarChart3 className="h-4 w-4 mr-2 text-green-600" />
                      <div className="text-left">
                        <p className="text-sm font-medium">Lihat Statistik</p>
                        <p className="text-xs text-muted-foreground">Analisis lengkap</p>
                      </div>
                    </Link>
                  </Button>

                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="/admin/kategori">
                      <Tag className="h-4 w-4 mr-2 text-purple-600" />
                      <div className="text-left">
                        <p className="text-sm font-medium">Kelola Kategori</p>
                        <p className="text-xs text-muted-foreground">Tambah/edit kategori</p>
                      </div>
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Status Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Ringkasan Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Menunggu</span>
                    <span className="text-sm font-medium text-yellow-600">{safeStats.menunggu}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Diproses</span>
                    <span className="text-sm font-medium text-blue-600">{safeStats.diproses}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Selesai</span>
                    <span className="text-sm font-medium text-green-600">{safeStats.selesai}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Ditolak</span>
                    <span className="text-sm font-medium text-red-600">{safeStats.ditolak}</span>
                  </div>
                  <div className="pt-3 border-t">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Total</span>
                      <span className="text-sm font-bold">{safeStats.totalPengaduan}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
