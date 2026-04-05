import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Eye, MessageSquare, Clock, CheckCircle, AlertCircle, FileText } from 'lucide-react';

interface Pengaduan {
    id_pengaduan: number;
    judul: string;
    status: string;
    kategori?: { nama_kategori: string };
}

interface Props {
    pengaduan: Pengaduan[];
}

export default function Dashboard({ pengaduan = [] }: Props) {
    const total = pengaduan.length;
    const menunggu = pengaduan.filter(d => d.status === "menunggu").length;
    const diproses = pengaduan.filter(d => d.status === "diproses").length;
    const selesai = pengaduan.filter(d => d.status === "selesai").length;
    const recentPengaduan = pengaduan.slice(0, 3);

    return (
        <AppLayout>
            <Head title="Dashboard" />
            <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                        <p className="text-muted-foreground">Selamat datang di sistem pengaduan sarana sekolah</p>
                    </div>
                    <Button asChild>
                        <Link href="/siswa/pengaduan/buat">
                            <PlusCircle className="h-4 w-4 mr-2" />
                            Buat Pengaduan
                        </Link>
                    </Button>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Pengaduan</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{total}</div>
                            <p className="text-xs text-muted-foreground">Semua pengaduan yang Anda buat</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Menunggu</CardTitle>
                            <Clock className="h-4 w-4 text-yellow-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-yellow-600">{menunggu}</div>
                            <p className="text-xs text-muted-foreground">Sedang dalam antrian</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Diproses</CardTitle>
                            <AlertCircle className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">{diproses}</div>
                            <p className="text-xs text-muted-foreground">Sedang ditindaklanjuti</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Selesai</CardTitle>
                            <CheckCircle className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">{selesai}</div>
                            <p className="text-xs text-muted-foreground">Telah selesai diproses</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent & Quick Actions */}
                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Pengaduan Terbaru</CardTitle>
                            <CardDescription>3 pengaduan terakhir yang Anda buat</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {recentPengaduan.length > 0 ? (
                                <div className="space-y-3">
                                    {recentPengaduan.map((p) => (
                                        <div key={p.id_pengaduan} className="flex items-center justify-between p-3 border rounded-lg">
                                            <div className="flex-1">
                                                <p className="font-medium text-sm">{p.judul}</p>
                                                <p className="text-xs text-muted-foreground">{p.kategori?.nama_kategori}</p>
                                            </div>
                                            <Badge className={
                                                p.status === 'menunggu' ? 'bg-yellow-100 text-yellow-800' :
                                                p.status === 'diproses' ? 'bg-blue-100 text-blue-800' :
                                                'bg-green-100 text-green-800'
                                            }>
                                                {p.status}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-4">
                                    <p className="text-muted-foreground text-sm">Belum ada pengaduan</p>
                                </div>
                            )}
                            <div className="mt-4">
                                <Button variant="outline" size="sm" asChild className="w-full">
                                    <Link href="/siswa/pengaduan/status">
                                        <Eye className="h-4 w-4 mr-2" />
                                        Lihat Semua
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                            <CardDescription>Akses cepat ke fitur-fitur utama</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <Button asChild className="w-full justify-start">
                                <Link href="/siswa/pengaduan/buat">
                                    <PlusCircle className="h-4 w-4 mr-2" />
                                    Buat Pengaduan Baru
                                </Link>
                            </Button>
                            <Button variant="outline" asChild className="w-full justify-start">
                                <Link href="/siswa/pengaduan/status">
                                    <Eye className="h-4 w-4 mr-2" />
                                    Lihat Status Pengaduan
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}