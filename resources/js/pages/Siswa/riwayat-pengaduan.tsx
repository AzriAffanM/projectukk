import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Calendar, FileText, Clock, CheckCircle, AlertCircle, Loader2, Tag } from 'lucide-react';
import { Pengaduan, HistoriPengaduan } from '@/types';

interface Props {
    pengaduan: Pengaduan;
    riwayat: HistoriPengaduan[];
}

export default function RiwayatPengaduan({ pengaduan, riwayat }: Props) {
    const getStatusMeta = (status: string) => {
        switch (status) {
            case 'menunggu':
                return { icon: <Clock size={13} />, label: 'Menunggu', cls: 'status-menunggu', dot: '#eab308' };
            case 'diproses':
                return { icon: <Loader2 size={13} className="spin" />, label: 'Diproses', cls: 'status-diproses', dot: '#3b82f6' };
            case 'selesai':
                return { icon: <CheckCircle size={13} />, label: 'Selesai', cls: 'status-selesai', dot: '#22c55e' };
            default:
                return { icon: <AlertCircle size={13} />, label: status, cls: 'status-default', dot: '#9ca3af' };
        }
    };

    const formatDate = (d: string) =>
        new Date(d).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });

    const formatOnlyDate = (d: string) =>
        new Date(d).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });

    const current = getStatusMeta(pengaduan.status);

    return (
        <AppLayout>
            <Head title={`Riwayat Pengaduan #${pengaduan.id_pengaduan}`} />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

                .rp-page {
                    font-family: 'DM Sans', sans-serif;
                    min-height: 100vh;
                    padding: 2.5rem 1.5rem;
                }

                .rp-header {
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

                .page-title {
                    font-family: 'Instrument Serif', serif;
                    font-size: 2.4rem;
                    font-weight: 400;
                    letter-spacing: -0.02em;
                    line-height: 1.1;
                    margin: 0 0 0.5rem;
                }

                .page-subtitle {
                    font-size: 0.9rem;
                    color: var(--muted-foreground);
                    margin: 0;
                }

                .rp-wrap {
                    max-width: 680px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }

                /* Card */
                .r-card {
                    background: var(--card);
                    border: 1px solid var(--border);
                    border-radius: 16px;
                    overflow: hidden;
                }

                .r-card-header {
                    padding: 1.5rem 2rem;
                    border-bottom: 1px solid var(--border);
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }

                .r-card-badge {
                    width: 32px;
                    height: 32px;
                    border-radius: 8px;
                    background: var(--foreground);
                    color: var(--background);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .r-card-title {
                    font-size: 1rem;
                    font-weight: 600;
                    margin: 0;
                }
                .r-card-desc {
                    font-size: 0.8rem;
                    color: var(--muted-foreground);
                    margin: 0;
                }

                .r-card-body {
                    padding: 1.75rem 2rem;
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }

                .info-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1rem;
                }
                @media (max-width: 480px) { .info-grid { grid-template-columns: 1fr; } }

                .info-label {
                    font-size: 0.74rem;
                    font-weight: 500;
                    color: var(--muted-foreground);
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    margin-bottom: 0.25rem;
                }
                .info-value { font-size: 0.88rem; font-weight: 500; }

                .divider { height: 1px; background: var(--border); }

                .block-label {
                    font-size: 0.82rem;
                    font-weight: 600;
                    margin-bottom: 0.4rem;
                }
                .block-val {
                    font-size: 0.875rem;
                    color: var(--muted-foreground);
                    line-height: 1.65;
                    white-space: pre-wrap;
                }

                /* Status badge */
                .status-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.3rem;
                    padding: 0.2rem 0.6rem;
                    border-radius: 999px;
                    font-size: 0.74rem;
                    font-weight: 600;
                    border: 1px solid transparent;
                }
                .status-menunggu { background: #fef9c3; color: #854d0e; border-color: #fde047; }
                .status-diproses { background: #dbeafe; color: #1e40af; border-color: #93c5fd; }
                .status-selesai { background: #dcfce7; color: #14532d; border-color: #86efac; }
                .status-default { background: var(--muted); color: var(--muted-foreground); }

                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

                /* Timeline */
                .timeline {
                    position: relative;
                    padding-left: 0;
                }

                .timeline-line {
                    position: absolute;
                    left: 15px;
                    top: 8px;
                    bottom: 0;
                    width: 1px;
                    background: var(--border);
                }

                .timeline-item {
                    display: flex;
                    gap: 1rem;
                    align-items: flex-start;
                    padding-bottom: 1.75rem;
                    position: relative;
                }
                .timeline-item:last-child { padding-bottom: 0; }

                .timeline-dot-wrap {
                    position: relative;
                    z-index: 1;
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    background: var(--card);
                    border: 2px solid var(--border);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .timeline-dot {
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                }

                .timeline-content { flex: 1; padding-top: 4px; }

                .timeline-top {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    margin-bottom: 0.5rem;
                    flex-wrap: wrap;
                }

                .timeline-date {
                    font-size: 0.78rem;
                    color: var(--muted-foreground);
                }

                .timeline-note {
                    background: var(--muted);
                    border-radius: 10px;
                    padding: 0.75rem 1rem;
                    font-size: 0.84rem;
                    color: var(--muted-foreground);
                    line-height: 1.55;
                }

                .timeline-first-tag {
                    font-size: 0.74rem;
                    color: #3b82f6;
                    font-weight: 500;
                    margin-top: 0.4rem;
                }

                /* Empty */
                .empty-wrap {
                    padding: 3rem 2rem;
                    text-align: center;
                }
                .empty-icon {
                    width: 48px;
                    height: 48px;
                    border-radius: 12px;
                    background: var(--muted);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 1rem;
                    color: var(--muted-foreground);
                }
                .empty-title {
                    font-family: 'Instrument Serif', serif;
                    font-size: 1.3rem;
                    font-weight: 400;
                    margin: 0 0 0.35rem;
                }
                .empty-sub { font-size: 0.84rem; color: var(--muted-foreground); margin: 0; }

                /* Footer buttons */
                .r-footer {
                    display: flex;
                    gap: 0.75rem;
                    flex-wrap: wrap;
                }

                .btn-primary {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.4rem;
                    font-size: 0.84rem;
                    font-weight: 600;
                    color: var(--primary-foreground);
                    background: var(--foreground);
                    border: none;
                    padding: 0.55rem 1.25rem;
                    border-radius: 8px;
                    cursor: pointer;
                    text-decoration: none;
                    transition: opacity 0.15s;
                    font-family: 'DM Sans', sans-serif;
                }
                .btn-primary:hover { opacity: 0.85; }

                .btn-secondary {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.4rem;
                    font-size: 0.84rem;
                    font-weight: 500;
                    color: var(--foreground);
                    background: transparent;
                    border: 1px solid var(--border);
                    padding: 0.55rem 1.25rem;
                    border-radius: 8px;
                    cursor: pointer;
                    text-decoration: none;
                    transition: all 0.15s;
                    font-family: 'DM Sans', sans-serif;
                }
                .btn-secondary:hover { background: var(--muted); }

                @media (max-width: 560px) {
                    .page-title { font-size: 1.9rem; }
                    .r-card-body { padding: 1.5rem; }
                    .r-card-header { padding: 1.25rem 1.5rem; }
                }
            `}</style>

            <div className="rp-page">
                <div className="rp-header">
                    <Link href="/siswa/pengaduan/status" className="back-btn">
                        <ArrowLeft size={14} />
                        Kembali ke Status
                    </Link>
                    <h1 className="page-title">Riwayat Pengaduan</h1>
                    <p className="page-subtitle">Tracking perubahan status pengaduan #{pengaduan.id_pengaduan}</p>
                </div>

                <div className="rp-wrap">
                    {/* Info Card */}
                    <div className="r-card">
                        <div className="r-card-header">
                            <div className="r-card-badge">
                                <FileText size={15} />
                            </div>
                            <div>
                                <p className="r-card-title">Informasi Pengaduan</p>
                                <p className="r-card-desc">Detail lengkap pengaduan Anda</p>
                            </div>
                        </div>
                        <div className="r-card-body">
                            <div className="info-grid">
                                <div>
                                    <p className="info-label">ID Pengaduan</p>
                                    <p className="info-value">#{pengaduan.id_pengaduan}</p>
                                </div>
                                <div>
                                    <p className="info-label">Status Saat Ini</p>
                                    <span className={`status-badge ${current.cls}`}>
                                        {current.icon}
                                        {current.label}
                                    </span>
                                </div>
                                <div>
                                    <p className="info-label">Kategori</p>
                                    <p className="info-value">{pengaduan.kategori?.nama_kategori}</p>
                                </div>
                                <div>
                                    <p className="info-label">Tanggal Pengaduan</p>
                                    <p className="info-value">{formatOnlyDate(pengaduan.tanggal_pengaduan)}</p>
                                </div>
                            </div>

                            <div className="divider" />

                            <div>
                                <p className="block-label">Judul</p>
                                <p className="block-val">{pengaduan.judul}</p>
                            </div>

                            <div>
                                <p className="block-label">Deskripsi</p>
                                <p className="block-val">{pengaduan.deskripsi}</p>
                            </div>

                            {pengaduan.foto && (
                                <div>
                                    <p className="block-label">Foto Bukti</p>
                                    <img
                                        src={`/storage/${pengaduan.foto}`}
                                        alt="Foto bukti"
                                        style={{ maxWidth: '320px', borderRadius: '10px', border: '1px solid var(--border)', display: 'block' }}
                                        onError={(e) => {
                                            console.error('Image load error in riwayat:', e);
                                            console.error('Failed src:', `/storage/pengaduan/${pengaduan.foto}`);
                                        }}
                                        onLoad={() => {
                                            console.log('Image loaded successfully in riwayat:', `/storage/pengaduan/${pengaduan.foto}`);
                                        }}
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Timeline Card */}
                    <div className="r-card">
                        <div className="r-card-header">
                            <div className="r-card-badge">
                                <Calendar size={15} />
                            </div>
                            <div>
                                <p className="r-card-title">Timeline Perubahan Status</p>
                                <p className="r-card-desc">Riwayat dari awal hingga saat ini</p>
                            </div>
                        </div>
                        <div className="r-card-body">
                            {riwayat.length === 0 ? (
                                <div className="empty-wrap">
                                    <div className="empty-icon">
                                        <AlertCircle size={22} strokeWidth={1.5} />
                                    </div>
                                    <p className="empty-title">Belum Ada Riwayat</p>
                                    <p className="empty-sub">Belum ada perubahan status untuk pengaduan ini.</p>
                                </div>
                            ) : (
                                <div className="timeline">
                                    <div className="timeline-line" />
                                    {riwayat.map((item, index) => {
                                        const meta = getStatusMeta(item.status);
                                        return (
                                            <div key={item.id_histori} className="timeline-item">
                                                <div className="timeline-dot-wrap">
                                                    <div className="timeline-dot" style={{ background: meta.dot }} />
                                                </div>
                                                <div className="timeline-content">
                                                    <div className="timeline-top">
                                                        <span className={`status-badge ${meta.cls}`}>
                                                            {meta.icon}
                                                            {meta.label}
                                                        </span>
                                                        <span className="timeline-date">{formatDate(item.tanggal_update)}</span>
                                                    </div>
                                                    {item.keterangan && (
                                                        <div className="timeline-note">{item.keterangan}</div>
                                                    )}
                                                    {index === 0 && (
                                                        <p className="timeline-first-tag">• Status awal pengaduan</p>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="r-footer">
                        <Link href={`/siswa/pengaduan/${pengaduan.id_pengaduan}/feedback`} className="btn-primary">
                            Lihat Feedback Admin
                        </Link>
                        <Link href="/siswa/pengaduan/buat" className="btn-secondary">
                            Buat Pengaduan Baru
                        </Link>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}