import React, { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Upload, X, Save, Trash2 } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Kategori } from '@/types';

interface Props {
    pengaduan: {
        id_pengaduan: number;
        id_kategori: number;
        judul: string;
        deskripsi: string;
        foto: string | null;
        status: string;
        kategori?: Kategori;
    };
    kategori: Kategori[];
}

export default function EditPengaduan({ pengaduan, kategori }: Props) {
    const [data, setData] = useState({
        id_kategori: pengaduan.id_kategori?.toString() || '',
        judul: pengaduan.judul || '',
        deskripsi: pengaduan.deskripsi || '',
        foto: null as File | null,
    });

    const [preview, setPreview] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        if (pengaduan.foto) {
            // ✅ DB sudah simpan "pengaduan/namafile.jpg", cukup prefix /storage/
            setPreview(`/storage/${pengaduan.foto}`);
        }
    }, [pengaduan.foto]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData(prev => ({ ...prev, foto: file }));
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(e.type === 'dragenter' || e.type === 'dragover');
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
            setData(prev => ({ ...prev, foto: file }));
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);

        const formData = new FormData();
        formData.append('_method', 'PATCH');
        formData.append('id_kategori', data.id_kategori);
        formData.append('judul', data.judul);
        formData.append('deskripsi', data.deskripsi);
        if (data.foto instanceof File) {
            formData.append('foto', data.foto);
        }

        router.post(`/siswa/pengaduan/${pengaduan.id_pengaduan}/update`, formData, {
            onSuccess: () => {
                router.visit('/siswa/pengaduan/status');
            },
            onError: (errors) => {
                console.error('Update failed:', errors);
                setProcessing(false);
            },
            onFinish: () => {
                setProcessing(false);
            },
        });
    };

    const handleDelete = () => {
        router.delete(`/siswa/pengaduan/${pengaduan.id_pengaduan}`, {
            onSuccess: () => {
                router.visit('/siswa/pengaduan/status');
            },
            onError: (errors) => {
                console.error('Delete failed:', errors);
            },
        });
        setShowDeleteModal(false);
    };

    const removeFile = () => {
        setData(prev => ({ ...prev, foto: null }));
        setPreview(null);
    };

    return (
        <AppLayout>
            <Head title={`Edit Pengaduan - ${pengaduan.judul}`} />

            <style>{`
                .edit-page {
                    font-family: 'DM Sans', sans-serif;
                    min-height: 100vh;
                    padding: 2.5rem 1.5rem;
                }
                .edit-header {
                    max-width: 680px;
                    margin: 0 auto 2.5rem;
                }
                .back-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.4rem;
                    font-size: 0.82rem;
                    font-weight: 500;
                    color: var(--muted-foreground);
                    text-decoration: none;
                    padding: 0.4rem 0.8rem;
                    border-radius: 6px;
                    border: 1px solid var(--border);
                    background: transparent;
                    transition: all 0.15s ease;
                    margin-bottom: 1.5rem;
                }
                .back-btn:hover { background: var(--accent); color: var(--foreground); }
                .page-title { font-size: 2.4rem; font-weight: 600; margin: 0 0 0.5rem; }
                .page-subtitle { font-size: 0.9rem; color: var(--muted-foreground); margin: 0; }
                .edit-form {
                    max-width: 680px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                .form-card {
                    background: var(--card);
                    border: 1px solid var(--border);
                    border-radius: 16px;
                    overflow: hidden;
                }
                .form-header {
                    padding: 1.5rem 2rem;
                    border-bottom: 1px solid var(--border);
                }
                .form-title { font-size: 1.1rem; font-weight: 600; margin: 0; }
                .form-body { padding: 2rem; }
                .form-group { margin-bottom: 1.5rem; }
                .form-actions {
                    display: flex;
                    gap: 0.75rem;
                    justify-content: flex-end;
                    margin-top: 2rem;
                }
                .file-upload {
                    border: 2px dashed var(--border);
                    border-radius: 12px;
                    padding: 2rem;
                    text-align: center;
                    transition: all 0.15s ease;
                    position: relative;
                }
                .file-upload:hover, .file-upload.drag-active {
                    border-color: var(--primary);
                }
                .file-preview {
                    width: 100%;
                    max-height: 200px;
                    object-fit: cover;
                    border-radius: 8px;
                }
                .delete-modal {
                    position: fixed;
                    inset: 0;
                    background: rgba(0,0,0,0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 50;
                }
                .modal-content {
                    background: var(--card);
                    border-radius: 16px;
                    padding: 2rem;
                    max-width: 400px;
                    width: 90%;
                }
                .modal-title { font-size: 1.1rem; font-weight: 600; margin-bottom: 1rem; }
                .modal-text { color: var(--muted-foreground); margin-bottom: 1.5rem; line-height: 1.6; }
                .modal-actions { display: flex; gap: 0.75rem; justify-content: flex-end; }
                @media (max-width: 560px) {
                    .edit-page { padding: 1.5rem 1rem; }
                    .form-body { padding: 1.5rem; }
                }
            `}</style>

            <div className="edit-page">
                <div className="edit-header">
                    <Link href="/siswa/pengaduan/status" className="back-btn">
                        <ArrowLeft size={14} />
                        Kembali ke Status
                    </Link>
                    <h1 className="page-title">Edit Pengaduan</h1>
                    <p className="page-subtitle">Perbarui informasi pengaduan #{pengaduan.id_pengaduan}</p>
                </div>

                <div className="edit-form">
                    <form onSubmit={handleSubmit}>
                        <div className="form-card">
                            <div className="form-header">
                                <h2 className="form-title">Edit Informasi Pengaduan</h2>
                            </div>
                            <div className="form-body">
                                <div className="form-group">
                                    <Label htmlFor="id_kategori">Kategori</Label>
                                    <Select
                                        value={data.id_kategori}
                                        onValueChange={(value) => setData(prev => ({ ...prev, id_kategori: value }))}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih kategori" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {kategori.map((kat) => (
                                                <SelectItem key={kat.id_kategori} value={kat.id_kategori.toString()}>
                                                    {kat.nama_kategori}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="form-group">
                                    <Label htmlFor="judul">Judul Pengaduan</Label>
                                    <Input
                                        id="judul"
                                        type="text"
                                        value={data.judul}
                                        onChange={(e) => setData(prev => ({ ...prev, judul: e.target.value }))}
                                        placeholder="Masukkan judul pengaduan"
                                        className="w-full"
                                    />
                                </div>

                                <div className="form-group">
                                    <Label htmlFor="deskripsi">Deskripsi Lengkap</Label>
                                    <Textarea
                                        id="deskripsi"
                                        value={data.deskripsi}
                                        onChange={(e) => setData(prev => ({ ...prev, deskripsi: e.target.value }))}
                                        placeholder="Jelaskan secara detail masalah yang Anda laporkan"
                                        rows={5}
                                        className="w-full"
                                    />
                                </div>

                                <div className="form-group">
                                    <Label>Foto Bukti (Opsional)</Label>
                                    <div
                                        className={`file-upload ${dragActive ? 'drag-active' : ''}`}
                                        onDragEnter={handleDrag}
                                        onDragLeave={handleDrag}
                                        onDragOver={handleDrag}
                                        onDrop={handleDrop}
                                    >
                                        {preview ? (
                                            <div className="relative">
                                                <img
                                                    src={preview}
                                                    alt="Preview"
                                                    className="file-preview"
                                                    onError={() => setPreview(null)}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={removeFile}
                                                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        ) : (
                                            <div>
                                                <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                                                <p className="text-sm text-gray-600 mb-2">
                                                    Drag & drop foto di sini atau klik untuk memilih
                                                </p>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => document.getElementById('foto-input')?.click()}
                                                >
                                                    Pilih File
                                                </Button>
                                                <Input
                                                    id="foto-input"
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleFileChange}
                                                    style={{ display: 'none' }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">Format: JPEG, PNG, JPG — Maks. 2MB</p>
                                </div>

                                <div className="form-actions">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setShowDeleteModal(true)}
                                        className="text-red-600 hover:text-red-700"
                                    >
                                        <Trash2 className="w-4 h-4 mr-2" />
                                        Hapus Pengaduan
                                    </Button>
                                    <Button type="submit" disabled={processing}>
                                        <Save className="w-4 h-4 mr-2" />
                                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>

                {showDeleteModal && (
                    <div className="delete-modal" onClick={() => setShowDeleteModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <h3 className="modal-title">Konfirmasi Hapus</h3>
                            <p className="modal-text">
                                Apakah Anda yakin ingin menghapus pengaduan{' '}
                                <strong>"{pengaduan.judul}"</strong>?{' '}
                                Tindakan ini tidak dapat dibatalkan.
                            </p>
                            <div className="modal-actions">
                                <Button type="button" variant="outline" onClick={() => setShowDeleteModal(false)}>
                                    Batal
                                </Button>
                                <Button type="button" onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
                                    Hapus
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}