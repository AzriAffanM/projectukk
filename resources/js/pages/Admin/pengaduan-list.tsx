import React, { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '../../layouts/admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  FileText, 
  Search, 
  Filter, 
  Eye, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Calendar,
  User,
  Tag
} from 'lucide-react';

interface Pengaduan {
  id_pengaduan: number;
  judul: string;
  deskripsi: string;
  status: string;
  tanggal_pengaduan: string;
  user: {
    nama: string;
    email: string;
  };
  kategori: {
    nama_kategori: string;
  };
}

interface Props {
  pengaduan: Pengaduan[];
}

const DaftarPengaduan: React.FC<Props> = ({ pengaduan = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [kategoriFilter, setKategoriFilter] = useState('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filteredPengaduan, setFilteredPengaduan] = useState(pengaduan);

  // Filter data
  useEffect(() => {
    let filtered = pengaduan;

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.deskripsi.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(p => p.status === statusFilter);
    }

    if (kategoriFilter !== 'all') {
      filtered = filtered.filter(p => p.kategori?.nama_kategori === kategoriFilter);
    }

    setFilteredPengaduan(filtered);
  }, [pengaduan, searchTerm, statusFilter, kategoriFilter]);
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'menunggu':
        return 'bg-yellow-100 text-yellow-800';
      case 'diproses':
        return 'bg-blue-100 text-blue-800';
      case 'selesai':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'menunggu':
        return <Clock className="h-4 w-4" />;
      case 'diproses':
        return <AlertTriangle className="h-4 w-4" />;
      case 'selesai':
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <AdminLayout>
      <Head title="Daftar Pengaduan" />
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-black leading-tight">Daftar Pengaduan</h1>
            <p className="text-muted-foreground">Kelola semua pengaduan yang masuk ke sistem</p>
          </div>
        </div>
        
        {/* Statistics Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Pengaduan</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pengaduan.length}</div>
              <p className="text-xs text-muted-foreground">Semua pengaduan</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Menunggu</CardTitle>
              <Clock className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                {pengaduan.filter(p => p.status === 'menunggu').length}
              </div>
              <p className="text-xs text-muted-foreground">Perlu diproses</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Diproses</CardTitle>
              <AlertTriangle className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {pengaduan.filter(p => p.status === 'diproses').length}
              </div>
              <p className="text-xs text-muted-foreground">Sedang ditangani</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Selesai</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {pengaduan.filter(p => p.status === 'selesai').length}
              </div>
              <p className="text-xs text-muted-foreground">Telah selesai</p>
            </CardContent>
          </Card>
        </div>

        {/* Pengaduan List */}
        <Card>
          <CardHeader>
            <CardTitle>Semua Pengaduan</CardTitle>
            <CardDescription>Daftar lengkap semua pengaduan yang masuk</CardDescription>
          </CardHeader>
          <CardContent>
            {pengaduan.length > 0 ? (
              <div className="space-y-4">
                {pengaduan.map((item) => (
                  <div key={item.id_pengaduan} className="border rounded-lg p-4 hover:bg-black transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getStatusColor(item.status)}>
                            {getStatusIcon(item.status)}
                            <span className="ml-1">{item.status}</span>
                          </Badge>
                          <Badge variant="outline">
                            <Tag className="h-3 w-3 mr-1" />
                            {item.kategori?.nama_kategori}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-lg mb-2">{item.judul}</h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.deskripsi}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            <span>{item.user?.nama}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(item.tanggal_pengaduan).toLocaleDateString('id-ID')}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/admin/pengaduan/${item.id_pengaduan}`}>
                            <Eye className="h-4 w-4 mr-1" />
                            Detail
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada pengaduan</h3>
                <p className="text-gray-500">Belum ada pengaduan yang masuk ke sistem</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default DaftarPengaduan;
