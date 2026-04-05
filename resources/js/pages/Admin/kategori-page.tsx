import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '../../layouts/admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tag, Plus, Search, Edit, Trash2, FileText } from 'lucide-react';

interface Kategori {
    id_kategori: number;
    nama_kategori: string;
    deskripsi?: string;
    created_at: string;
    pengaduan_count?: number;
}

interface Props {
    kategori: Kategori[];
}

const ManajemenKategori: React.FC<Props> = ({ kategori = [] }) => {
    const [searchTerm, setSearchTerm]           = useState('');
    const [isAddingModal, setIsAddingModal]     = useState(false);
    const [editingKategori, setEditingKategori] = useState<Kategori | null>(null);
    const [deleteTarget, setDeleteTarget]       = useState<Kategori | null>(null);
    const [processing, setProcessing]           = useState(false);

    // Form state tambah
    const [addForm, setAddForm] = useState({ nama_kategori: '', deskripsi: '' });
    // Form state edit
    const [editForm, setEditForm] = useState({ nama_kategori: '', deskripsi: '' });

    const filteredKategori = kategori.filter(item =>
        item.nama_kategori.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // ── TAMBAH ────────────────────────────────────────────────────────────────
    const handleAdd = () => {
        if (!addForm.nama_kategori.trim()) return;
        setProcessing(true);
        router.post('/admin/kategori', addForm, {
            onSuccess: () => {
                setIsAddingModal(false);
                setAddForm({ nama_kategori: '', deskripsi: '' });
            },
            onFinish: () => setProcessing(false),
        });
    };

    // ── EDIT ──────────────────────────────────────────────────────────────────
    const openEdit = (item: Kategori) => {
        setEditingKategori(item);
        setEditForm({ nama_kategori: item.nama_kategori, deskripsi: item.deskripsi || '' });
    };

    const handleEdit = () => {
        if (!editingKategori || !editForm.nama_kategori.trim()) return;
        setProcessing(true);
        router.patch(`/admin/kategori/${editingKategori.id_kategori}`, editForm, {
            onSuccess: () => setEditingKategori(null),
            onFinish: () => setProcessing(false),
        });
    };

    // ── HAPUS ─────────────────────────────────────────────────────────────────
    const handleDelete = () => {
        if (!deleteTarget) return;
        setProcessing(true);
        router.delete(`/admin/kategori/${deleteTarget.id_kategori}`, {
            onSuccess: () => setDeleteTarget(null),
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <AdminLayout>
            <Head title="Kategori Sarana" />
            <div className="p-6 space-y-6">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl text-black font-bold tracking-tight leading-tight">Kategori Sarana</h1>
                        <p className="text-muted-foreground">Kelola kategori untuk pengaduan sarana sekolah</p>
                    </div>
                    <Button className="flex items-center gap-2" onClick={() => setIsAddingModal(true)}>
                        <Plus className="h-4 w-4" />
                        Tambah Kategori
                    </Button>
                </div>

                {/* Search & Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card className="md:col-span-3">
                        <CardContent className="pt-6">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                                <Input
                                    placeholder="Cari kategori..."
                                    className="pl-10"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Kategori</CardTitle>
                            <Tag className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{kategori.length}</div>
                            <p className="text-xs text-muted-foreground">Kategori aktif</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Kategori List */}
                <Card>
                    <CardHeader>
                        <CardTitle>Daftar Kategori</CardTitle>
                        <CardDescription>Kelola semua kategori yang tersedia untuk pengaduan</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {filteredKategori.length > 0 ? (
                            <div className="space-y-3">
                                {filteredKategori.map((item) => (
                                    <div key={item.id_kategori} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                                    <Tag className="h-4 w-4 text-blue-600" />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold">{item.nama_kategori}</h3>
                                                    {item.deskripsi && (
                                                        <p className="text-sm text-muted-foreground">{item.deskripsi}</p>
                                                    )}
                                                    <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                                                        <FileText className="h-3 w-3" />
                                                        <span>{item.pengaduan_count || 0} pengaduan</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Button variant="outline" size="sm" onClick={() => openEdit(item)}>
                                                    <Edit className="h-4 w-4 mr-1" />
                                                    Edit
                                                </Button>
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => setDeleteTarget(item)}
                                                    disabled={(item.pengaduan_count || 0) > 0}
                                                    title={(item.pengaduan_count || 0) > 0 ? 'Tidak bisa dihapus karena masih ada pengaduan' : ''}
                                                >
                                                    <Trash2 className="h-4 w-4 mr-1" />
                                                    Hapus
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 text-muted-foreground">
                                <Tag className="h-12 w-12 mx-auto mb-4 opacity-40" />
                                <p className="font-medium">
                                    {searchTerm ? 'Tidak ada kategori ditemukan' : 'Belum ada kategori'}
                                </p>
                                <p className="text-sm mt-1">
                                    {searchTerm ? 'Coba kata kunci lain' : 'Tambah kategori pertama untuk memulai'}
                                </p>
                                {!searchTerm && (
                                    <Button className="mt-4" onClick={() => setIsAddingModal(true)}>
                                        <Plus className="h-4 w-4 mr-2" />
                                        Tambah Kategori
                                    </Button>
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Kategori Populer */}
                <Card>
                    <CardHeader>
                        <CardTitle>Kategori Populer</CardTitle>
                        <CardDescription>Kategori dengan pengaduan terbanyak</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {[...kategori]
                                .sort((a, b) => (b.pengaduan_count || 0) - (a.pengaduan_count || 0))
                                .slice(0, 5)
                                .map((item, index) => (
                                    <div key={item.id_kategori} className="flex items-center justify-between p-3 border rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                                <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium">{item.nama_kategori}</p>
                                                {item.deskripsi && (
                                                    <p className="text-xs text-muted-foreground">{item.deskripsi}</p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium">{item.pengaduan_count || 0}</p>
                                            <p className="text-xs text-muted-foreground">pengaduan</p>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ── Modal Tambah ─────────────────────────────────────────────── */}
            {isAddingModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                    onClick={() => setIsAddingModal(false)}>
                    <div className="bg-white rounded-lg p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
                        <h2 className="text-lg font-semibold mb-4 text-black">Tambah Kategori Baru</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-black mb-1">
                                    Nama Kategori <span className="text-red-500">*</span>
                                </label>
                                <Input
                                    className="bg-white text-black border-gray-300"
                                    placeholder="Masukkan nama kategori"
                                    value={addForm.nama_kategori}
                                    onChange={e => setAddForm(p => ({ ...p, nama_kategori: e.target.value }))}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-black mb-1">Deskripsi</label>
                                <Input
                                    className="bg-white text-black border-gray-300"
                                    placeholder="Masukkan deskripsi (opsional)"
                                    value={addForm.deskripsi}
                                    onChange={e => setAddForm(p => ({ ...p, deskripsi: e.target.value }))}
                                />
                            </div>
                        </div>
                        <div className="flex gap-2 mt-6 justify-end">
                            <Button variant="outline" onClick={() => setIsAddingModal(false)} disabled={processing}>
                                Batal
                            </Button>
                            <Button onClick={handleAdd} disabled={processing || !addForm.nama_kategori.trim()}>
                                {processing ? 'Menyimpan...' : 'Simpan'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Modal Edit ───────────────────────────────────────────────── */}
            {editingKategori && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                    onClick={() => setEditingKategori(null)}>
                    <div className="bg-white rounded-lg p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
                        <h2 className="text-lg font-semibold mb-4 text-black">Edit Kategori</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-black mb-1">
                                    Nama Kategori <span className="text-red-500">*</span>
                                </label>
                                <Input
                                    className="bg-white text-black border-gray-300"
                                    value={editForm.nama_kategori}
                                    onChange={e => setEditForm(p => ({ ...p, nama_kategori: e.target.value }))}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-black mb-1">Deskripsi</label>
                                <Input
                                    className="bg-white text-black border-gray-300"
                                    value={editForm.deskripsi}
                                    onChange={e => setEditForm(p => ({ ...p, deskripsi: e.target.value }))}
                                />
                            </div>
                        </div>
                        <div className="flex gap-2 mt-6 justify-end">
                            <Button variant="outline" onClick={() => setEditingKategori(null)} disabled={processing}>
                                Batal
                            </Button>
                            <Button onClick={handleEdit} disabled={processing || !editForm.nama_kategori.trim()}>
                                {processing ? 'Menyimpan...' : 'Update'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Modal Konfirmasi Hapus ───────────────────────────────────── */}
            {deleteTarget && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                    onClick={() => setDeleteTarget(null)}>
                    <div className="bg-white rounded-lg p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
                        <h2 className="text-lg font-semibold mb-2 text-black">Konfirmasi Hapus</h2>
                        <p className="text-gray-600 mb-6">
                            Apakah Anda yakin ingin menghapus kategori <strong>"{deleteTarget.nama_kategori}"</strong>?
                            Tindakan ini tidak dapat dibatalkan.
                        </p>
                        <div className="flex gap-2 justify-end">
                            <Button variant="outline" onClick={() => setDeleteTarget(null)} disabled={processing}>
                                Batal
                            </Button>
                            <Button variant="destructive" onClick={handleDelete} disabled={processing}>
                                {processing ? 'Menghapus...' : 'Hapus'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default ManajemenKategori;