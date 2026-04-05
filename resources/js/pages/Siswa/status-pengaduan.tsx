import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import {
    ArrowLeft, Search, Eye, Clock, CheckCircle, AlertCircle,
    Loader2, X, FileText, Calendar, Tag
} from 'lucide-react';
import { Pengaduan } from '@/types';

interface Props {
    pengaduan?: Pengaduan[];
}

export default function StatusPengaduan({ pengaduan: initialPengaduan = [] }: Props) {
    const [pengaduan] = useState<Pengaduan[]>(initialPengaduan);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPengaduan, setSelectedPengaduan] = useState<Pengaduan | null>(null);

    const filteredPengaduan = pengaduan.filter(p =>
        p.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.kategori?.nama_kategori.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusMeta = (status: string) => {
        switch (status) {
            case 'menunggu':
                return { icon: <Clock size={13} />, label: 'Menunggu', cls: 'status-menunggu' };
            case 'diproses':
                return { icon: <Loader2 size={13} className="spin" />, label: 'Diproses', cls: 'status-diproses' };
            case 'selesai':
                return { icon: <CheckCircle size={13} />, label: 'Selesai', cls: 'status-selesai' };
            default:
                return { icon: <AlertCircle size={13} />, label: status, cls: 'status-default' };
        }
    };

    const formatDate = (dateString: string) =>
        new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric', month: 'long', day: 'numeric'
        });

    return (
        <AppLayout>
            <Head title="Status Pengaduan" />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

                .sp-page { font-family: 'DM Sans', sans-serif; min-height: 100vh; padding: 2.5rem 1.5rem; }
                .sp-header { max-width: 720px; margin: 0 auto 2.5rem; }
                .back-btn {
                    display: inline-flex; align-items: center; gap: 0.4rem;
                    font-size: 0.82rem; font-weight: 500; color: var(--muted-foreground);
                    text-decoration: none; padding: 0.4rem 0.8rem; border-radius: 6px;
                    border: 1px solid var(--border); background: transparent;
                    transition: all 0.15s ease; margin-bottom: 1.5rem;
                }
                .back-btn:hover { background: var(--accent); color: var(--foreground); }
                .page-title {
                    font-family: 'Instrument Serif', serif; font-size: 2.4rem; font-weight: 400;
                    letter-spacing: -0.02em; line-height: 1.1; margin: 0 0 0.5rem;
                }
                .page-subtitle { font-size: 0.9rem; color: var(--muted-foreground); font-weight: 400; margin: 0; }
                .sp-wrap { max-width: 720px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.25rem; }
                .search-wrap { position: relative; }
                .search-wrap svg { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--muted-foreground); }
                .search-wrap input { padding-left: 2.25rem; font-family: 'DM Sans', sans-serif; font-size: 0.875rem; }
                .p-card {
                    background: var(--card); border: 1px solid var(--border);
                    border-radius: 14px; overflow: hidden; transition: box-shadow 0.15s ease;
                }
                .p-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.07); }
                .p-card-body { padding: 1.5rem; display: flex; align-items: flex-start; gap: 1rem; }
                .p-card-icon {
                    width: 40px; height: 40px; border-radius: 10px; background: var(--muted);
                    display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px;
                }
                .p-card-content { flex: 1; }
                .p-card-top { display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap; margin-bottom: 0.4rem; }
                .p-card-title { font-size: 0.95rem; font-weight: 600; margin: 0; }
                .p-card-desc {
                    font-size: 0.84rem; color: var(--muted-foreground); margin: 0 0 0.75rem;
                    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
                }
                .p-card-meta { display: flex; align-items: center; gap: 1rem; font-size: 0.78rem; color: var(--muted-foreground); flex-wrap: wrap; }
                .p-card-meta span { display: flex; align-items: center; gap: 0.3rem; }
                .p-card-actions { display: flex; flex-direction: column; align-items: flex-end; gap: 0.5rem; flex-shrink: 0; }
                .status-badge {
                    display: inline-flex; align-items: center; gap: 0.3rem;
                    padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.74rem;
                    font-weight: 600; border: 1px solid transparent;
                }
                .status-menunggu { background: #fef9c3; color: #854d0e; border-color: #fde047; }
                .status-diproses { background: #dbeafe; color: #1e40af; border-color: #93c5fd; }
                .status-selesai  { background: #dcfce7; color: #14532d; border-color: #86efac; }
                .status-default  { background: var(--muted); color: var(--muted-foreground); }
                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                .detail-card { background: var(--card); border: 2px solid var(--foreground); border-radius: 16px; overflow: hidden; }
                .detail-header {
                    padding: 1.5rem 1.75rem 1.25rem; border-bottom: 1px solid var(--border);
                    display: flex; align-items: center; justify-content: space-between;
                }
                .detail-header-left { display: flex; align-items: center; gap: 0.75rem; }
                .detail-badge {
                    width: 32px; height: 32px; border-radius: 8px;
                    background: var(--foreground); color: var(--background);
                    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
                }
                .detail-title { font-size: 1rem; font-weight: 600; margin: 0; }
                .detail-sub { font-size: 0.8rem; color: var(--muted-foreground); margin: 0; }
                .close-btn {
                    width: 30px; height: 30px; border-radius: 6px; border: 1px solid var(--border);
                    background: transparent; color: var(--muted-foreground); cursor: pointer;
                    display: flex; align-items: center; justify-content: center; transition: all 0.15s;
                }
                .close-btn:hover { background: var(--muted); color: var(--foreground); }
                .detail-body { padding: 1.75rem; display: flex; flex-direction: column; gap: 1.5rem; }
                .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
                @media (max-width: 480px) { .info-grid { grid-template-columns: 1fr; } }
                .info-label {
                    font-size: 0.76rem; color: var(--muted-foreground); font-weight: 500;
                    margin-bottom: 0.2rem; text-transform: uppercase; letter-spacing: 0.04em;
                }
                .info-value { font-size: 0.88rem; font-weight: 500; }
                .divider { height: 1px; background: var(--border); }
                .text-block-label { font-size: 0.82rem; font-weight: 600; margin-bottom: 0.4rem; color: var(--foreground); }
                .text-block-val { font-size: 0.875rem; color: var(--muted-foreground); line-height: 1.6; }
                .detail-footer { padding: 1.25rem 1.75rem; border-top: 1px solid var(--border); display: flex; gap: 0.75rem; flex-wrap: wrap; }
                .btn-primary {
                    display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.84rem; font-weight: 600;
                    color: var(--primary-foreground); background: var(--foreground); border: none;
                    padding: 0.55rem 1.2rem; border-radius: 8px; cursor: pointer; text-decoration: none;
                    transition: opacity 0.15s; font-family: 'DM Sans', sans-serif;
                }
                .btn-primary:hover { opacity: 0.85; }
                .btn-secondary {
                    display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.84rem; font-weight: 500;
                    color: var(--foreground); background: transparent; border: 1px solid var(--border);
                    padding: 0.55rem 1.2rem; border-radius: 8px; cursor: pointer; text-decoration: none;
                    transition: all 0.15s; font-family: 'DM Sans', sans-serif;
                }
                .btn-secondary:hover { background: var(--muted); }
                .empty-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 3.5rem 2rem; text-align: center; }
                .empty-icon { width: 52px; height: 52px; border-radius: 12px; background: var(--muted); display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; color: var(--muted-foreground); }
                .empty-title { font-family: 'Instrument Serif', serif; font-size: 1.4rem; font-weight: 400; margin: 0 0 0.4rem; }
                .empty-sub { font-size: 0.86rem; color: var(--muted-foreground); margin: 0 0 1.5rem; }
                @media (max-width: 560px) {
                    .page-title { font-size: 1.9rem; }
                    .p-card-body { flex-direction: column; }
                    .p-card-actions { flex-direction: row; width: 100%; }
                }
            `}</style>

            <div className="sp-page">
                <div className="sp-header">
                    <Link href="/dashboard" className="back-btn">
                        <ArrowLeft size={14} />
                        Kembali ke Dashboard
                    </Link>
                    <h1 className="page-title">Status Pengaduan</h1>
                    <p className="page-subtitle">Pantau status pengaduan yang telah Anda buat</p>
                </div>

                <div className="sp-wrap">
                    <div className="search-wrap">
                        <Search size={15} />
                        <Input
                            placeholder="Cari judul atau kategori pengaduan..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {filteredPengaduan.length === 0 ? (
                        <div className="empty-card">
                            <div className="empty-icon">
                                <AlertCircle size={22} strokeWidth={1.5} />
                            </div>
                            <p className="empty-title">
                                {searchTerm ? 'Tidak ditemukan' : 'Belum ada pengaduan'}
                            </p>
                            <p className="empty-sub">
                                {searchTerm
                                    ? 'Coba kata kunci pencarian yang berbeda.'
                                    : 'Anda belum membuat pengaduan apapun.'}
                            </p>
                            {!searchTerm && (
                                <Link href="/siswa/pengaduan/buat" className="btn-primary" style={{ display: 'inline-flex' }}>
                                    Buat Pengaduan
                                </Link>
                            )}
                        </div>
                    ) : (
                        filteredPengaduan.map((p) => {
                            const meta = getStatusMeta(p.status);
                            return (
                                <div key={p.id_pengaduan} className="p-card">
                                    <div className="p-card-body">
                                        <div className="p-card-icon">
                                            <FileText size={18} strokeWidth={1.5} />
                                        </div>
                                        <div className="p-card-content">
                                            <div className="p-card-top">
                                                <p className="p-card-title">{p.judul}</p>
                                                <span className={`status-badge ${meta.cls}`}>
                                                    {meta.icon}
                                                    {meta.label}
                                                </span>
                                            </div>
                                            <p className="p-card-desc">{p.deskripsi}</p>
                                            <div className="p-card-meta">
                                                <span><Tag size={12} />{p.kategori?.nama_kategori}</span>
                                                <span><Calendar size={12} />{formatDate(p.tanggal_pengaduan)}</span>
                                                <span style={{ fontSize: '0.75rem' }}>#{p.id_pengaduan}</span>
                                            </div>
                                        </div>
                                        <div className="p-card-actions">
                                            <button
                                                className="btn-secondary"
                                                onClick={() => setSelectedPengaduan(
                                                    selectedPengaduan?.id_pengaduan === p.id_pengaduan ? null : p
                                                )}
                                                style={{ fontSize: '0.8rem', padding: '0.4rem 0.9rem' }}
                                            >
                                                <Eye size={13} />
                                                Detail
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}

                    {selectedPengaduan && (
                        <div className="detail-card">
                            <div className="detail-header">
                                <div className="detail-header-left">
                                    <div className="detail-badge">
                                        <FileText size={15} />
                                    </div>
                                    <div>
                                        <p className="detail-title">Detail Pengaduan</p>
                                        <p className="detail-sub">#{selectedPengaduan.id_pengaduan}</p>
                                    </div>
                                </div>
                                <button className="close-btn" onClick={() => setSelectedPengaduan(null)}>
                                    <X size={14} />
                                </button>
                            </div>

                            <div className="detail-body">
                                <div className="info-grid">
                                    <div className="info-item">
                                        <p className="info-label">ID Pengaduan</p>
                                        <p className="info-value">#{selectedPengaduan.id_pengaduan}</p>
                                    </div>
                                    <div className="info-item">
                                        <p className="info-label">Status</p>
                                        <span className={`status-badge ${getStatusMeta(selectedPengaduan.status).cls}`}>
                                            {getStatusMeta(selectedPengaduan.status).icon}
                                            {getStatusMeta(selectedPengaduan.status).label}
                                        </span>
                                    </div>
                                    <div className="info-item">
                                        <p className="info-label">Kategori</p>
                                        <p className="info-value">{selectedPengaduan.kategori?.nama_kategori}</p>
                                    </div>
                                    <div className="info-item">
                                        <p className="info-label">Tanggal Pengaduan</p>
                                        <p className="info-value">{formatDate(selectedPengaduan.tanggal_pengaduan)}</p>
                                    </div>
                                </div>

                                <div className="divider" />

                                <div>
                                    <p className="text-block-label">Judul</p>
                                    <p className="text-block-val">{selectedPengaduan.judul}</p>
                                </div>

                                <div>
                                    <p className="text-block-label">Deskripsi</p>
                                    <p className="text-block-val" style={{ whiteSpace: 'pre-wrap' }}>
                                        {selectedPengaduan.deskripsi}
                                    </p>
                                </div>

                                {selectedPengaduan.foto && (
                                    <div>
                                        <p className="text-block-label">Foto Bukti</p>
                                        {/* ✅ DB simpan "pengaduan/namafile.jpg", cukup prefix /storage/ */}
                                        <img
                                            src={`/storage/${selectedPengaduan.foto}`}
                                            alt="Foto bukti"
                                            style={{
                                                maxWidth: '320px', borderRadius: '10px',
                                                border: '1px solid var(--border)', display: 'block'
                                            }}
                                            onError={(e) => (e.currentTarget.style.display = 'none')}
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="detail-footer">
                                <Link href={`/siswa/pengaduan/${selectedPengaduan.id_pengaduan}/riwayat`} className="btn-primary">
                                    Lihat Riwayat
                                </Link>
                                <Link href={`/siswa/pengaduan/${selectedPengaduan.id_pengaduan}/edit`} className="btn-secondary">
                                    Edit Pengaduan
                                </Link>
                                <Link href={`/siswa/pengaduan/${selectedPengaduan.id_pengaduan}/feedback`} className="btn-secondary">
                                    Lihat Feedback
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}