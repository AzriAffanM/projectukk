import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '../../layouts/admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ArrowLeft,
  FileText, 
  User, 
  Calendar, 
  Tag, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  MessageSquare,
  Edit,
  Trash2,
  Send,
  Star,
  TrendingUp
} from 'lucide-react';

interface Pengaduan {
  id_pengaduan: number;
  judul: string;
  deskripsi: string;
  status: string;
  tanggal_pengaduan: string;
  foto?: string;
  created_at: string;
  updated_at: string;
  user: {
    id_user: number;
    nama: string;
    email: string;
    kelas?: string;
  };
  kategori: {
    id_kategori: number;
    nama_kategori: string;
  };
  feedback?: Array<{
    id_feedback: number;
    pesan: string;
    created_at: string;
    admin?: {
      nama: string;
    };
  }>;
  rating?: number; // Rating dari siswa
}

interface Props {
  pengaduan: Pengaduan;
  stats?: {
    totalPengaduan: number;
    pengaduanHariIni: number;
    menunggu: number;
    diproses: number;
    selesai: number;
    pertumbuhan: number;
    rataWaktuPenyelesaian: number;
  };
}

const PengaduanDetail: React.FC<Props> = ({ pengaduan, stats }) => {
  const [feedbackForm, setFeedbackForm] = useState({
    pesan: '',
    status: pengaduan.status
  });
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingFeedback(true);

    router.post(`/admin/pengaduan/${pengaduan.id_pengaduan}/feedback`, {
      pesan: feedbackForm.pesan,
      status: feedbackForm.status
    }, {
      onSuccess: () => {
        setFeedbackForm({ ...feedbackForm, pesan: '' });
        setIsSubmittingFeedback(false);
      },
      onError: () => {
        setIsSubmittingFeedback(false);
      }
    });
  };

  const handleStatusUpdate = (newStatus: string) => {
    setIsUpdatingStatus(true);

    router.patch(`/admin/pengaduan/${pengaduan.id_pengaduan}/status`, {
      status: newStatus
    }, {
      onSuccess: () => {
        setIsUpdatingStatus(false);
      },
      onError: () => {
        setIsUpdatingStatus(false);
      }
    });
  };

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
      <Head title={`Detail Pengaduan - ${pengaduan.judul}`} />
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-black leading-tight">Detail Pengaduan</h1>
            <p className="text-muted-foreground">Informasi lengkap pengaduan #{pengaduan.id_pengaduan}</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Pengaduan Info */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{pengaduan.judul}</CardTitle>
                    <CardDescription className="mt-2">
                      <Badge className={getStatusColor(pengaduan.status)}>
                        {getStatusIcon(pengaduan.status)}
                        <span className="ml-1">{pengaduan.status}</span>
                      </Badge>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Deskripsi</h3>
                  <p className="text-gray-700 whitespace-pre-wrap">{pengaduan.deskripsi}</p>
                </div>
                
                {pengaduan.foto && (
                  <div>
                    <h3 className="font-medium mb-2">Bukti Foto</h3>
                    <div className="border rounded-lg overflow-hidden max-w-md">
                      <img 
                        src={`/storage/${pengaduan.foto}`} 
                        alt="Bukti foto" 
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Status Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Ubah Status</CardTitle>
                <CardDescription>Perbarui status pengaduan ini</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  {pengaduan.status !== 'menunggu' && (
                    <Button 
                      variant="outline" 
                      onClick={() => handleStatusUpdate('menunggu')}
                      disabled={isUpdatingStatus || pengaduan.status === 'menunggu'}
                    >
                      <Clock className="h-4 w-4 mr-2" />
                      Menunggu
                    </Button>
                  )}
                  {pengaduan.status !== 'diproses' && (
                    <Button 
                      variant="outline" 
                      onClick={() => handleStatusUpdate('diproses')}
                      disabled={isUpdatingStatus || pengaduan.status === 'diproses'}
                    >
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Proses
                    </Button>
                  )}
                  {pengaduan.status !== 'selesai' && (
                    <Button 
                      onClick={() => handleStatusUpdate('selesai')}
                      disabled={isUpdatingStatus || pengaduan.status === 'selesai'}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Selesai
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>    
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Informasi Pelapor */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Informasi Pelapor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium">Nama</p>
                  <p className="text-gray-700">{pengaduan.user.nama}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-gray-700">{pengaduan.user.email}</p>
                </div>
                {pengaduan.user.kelas && (
                  <div>
                    <p className="text-sm font-medium">Kelas</p>
                    <p className="text-gray-700">{pengaduan.user.kelas}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Informasi Pengaduan */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Detail Pengaduan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium">ID Pengaduan</p>
                  <p className="text-gray-700">#{pengaduan.id_pengaduan}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Kategori</p>
                  <Badge variant="outline">
                    <Tag className="h-3 w-3 mr-1" />
                    {pengaduan.kategori.nama_kategori}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium">Tanggal Pengaduan</p>
                  <p className="text-gray-700">
                    {new Date(pengaduan.tanggal_pengaduan).toLocaleDateString('id-ID')}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium">Dibuat Pada</p>
                  <p className="text-gray-700">
                    {new Date(pengaduan.created_at).toLocaleString('id-ID')}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium">Terakhir Update</p>
                  <p className="text-gray-700">
                    {new Date(pengaduan.updated_at).toLocaleString('id-ID')}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Feedback Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Berikan Feedback
                </CardTitle>
                <CardDescription>Tulis respons dan solusi untuk siswa</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="pesan">Pesan Feedback</Label>
                    <Textarea
                      id="pesan"
                      placeholder="Tulis respons Anda..."
                      value={feedbackForm.pesan}
                      onChange={(e) => setFeedbackForm({ ...feedbackForm, pesan: e.target.value })}
                      rows={4}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="status">Update Status</Label>
                    <Select 
                      value={feedbackForm.status} 
                      onValueChange={(value) => setFeedbackForm({ ...feedbackForm, status: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="menunggu">Menunggu</SelectItem>
                        <SelectItem value="diproses">Diproses</SelectItem>
                        <SelectItem value="selesai">Selesai</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={isSubmittingFeedback || !feedbackForm.pesan.trim()}
                  >
                    {isSubmittingFeedback ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Mengirim...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Kirim Feedback
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Rating dari Siswa */}
            {pengaduan.rating && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    Rating dari Siswa
                  </CardTitle>
                  <CardDescription>Penilaian kepuasan layanan</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-5 w-5 ${
                            star <= (pengaduan.rating ?? 0)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-lg font-semibold">{pengaduan.rating}/5.0</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Feedback History */}
            {pengaduan.feedback && pengaduan.feedback.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Riwayat Feedback
                  </CardTitle>
                  <CardDescription>Feedback yang telah diberikan</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {pengaduan.feedback.map((fb) => (
                    <div key={fb.id_feedback} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">
                          {fb.admin?.nama || 'Admin'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(fb.created_at).toLocaleDateString('id-ID')}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{fb.pesan}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default PengaduanDetail;
