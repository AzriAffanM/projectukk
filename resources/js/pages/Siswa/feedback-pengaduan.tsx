import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
    ArrowLeft,
    MessageSquare,
    FileText,
    Clock,
    CheckCircle,
    AlertCircle,
    Loader2,
    User,
    Info
} from 'lucide-react';
import { Pengaduan, Feedback } from '@/types';

interface Props {
    pengaduan: Pengaduan;
    feedback: Feedback[];
}

export default function FeedbackPengaduan({ pengaduan, feedback }: Props) {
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

    const formatDate = (d: string) =>
        new Date(d).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });

    const formatOnlyDate = (d: string) =>
        new Date(d).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });

    const getInitials = (name: string) =>
        name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

    const currentMeta = getStatusMeta(pengaduan.status);

    const statusNote =
        pengaduan.status === 'selesai'
            ? 'Terima kasih telah menggunakan sistem pengaduan sarana sekolah.'
            : pengaduan.status === 'diproses'
            ? 'Admin sedang memproses pengaduan Anda. Mohon tunggu update selanjutnya.'
            : 'Pengaduan Anda sedang dalam antrian dan akan segera diproses.';

    return (
        <AppLayout>
            <Head title={`Feedback Pengaduan #${pengaduan.id_pengaduan}`} />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

                .fp-page {
                    font-family: 'DM Sans', sans-serif;
                    min-height: 100vh;
                    padding: 2.5rem 1.5rem;
                }

                .fp-header {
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

                .fp-wrap {
                    max-width: 680px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }

                /* Card */
                .f-card {
                    background: var(--card);
                    border: 1px solid var(--border);
                    border-radius: 16px;
                    overflow: hidden;
                }

                .f-card-header {
                    padding: 1.5rem 2rem;
                    border-bottom: 1px solid var(--border);
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }

                .f-badge {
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

                .f-card-title { font-size: 1rem; font-weight: 600; margin: 0; }
                .f-card-desc { font-size: 0.8rem; color: var(--muted-foreground); margin: 0; }

                .f-card-body {
                    padding: 1.75rem 2rem;
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }

                /* Info grid */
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

                .block-label { font-size: 0.82rem; font-weight: 600; margin-bottom: 0.4rem; }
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

                /* Feedback items */
                .fb-list { display: flex; flex-direction: column; gap: 1rem; }

                .fb-item {
                    border: 1px solid var(--border);
                    border-radius: 12px;
                    padding: 1.25rem 1.5rem;
                    background: var(--muted);
                }

                .fb-top {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    margin-bottom: 0.85rem;
                    flex-wrap: wrap;
                }

                .fb-avatar {
                    width: 36px;
                    height: 36px;
                }

                .fb-name { font-size: 0.88rem; font-weight: 600; margin: 0; }
                .fb-date { font-size: 0.76rem; color: var(--muted-foreground); margin: 0; }

                .admin-tag {
                    font-size: 0.72rem;
                    font-weight: 600;
                    padding: 0.15rem 0.5rem;
                    border-radius: 4px;
                    background: #dbeafe;
                    color: #1e40af;
                    border: 1px solid #93c5fd;
                }

                .fb-message {
                    background: var(--card);
                    border: 1px solid var(--border);
                    border-radius: 8px;
                    padding: 0.85rem 1rem;
                    font-size: 0.875rem;
                    color: var(--foreground);
                    line-height: 1.65;
                    white-space: pre-wrap;
                }

                /* Status note */
                .status-note {
                    border-radius: 10px;
                    padding: 1rem 1.25rem;
                    border: 1px solid var(--border);
                    background: color-mix(in srgb, var(--foreground) 4%, transparent);
                    display: flex;
                    gap: 0.75rem;
                    align-items: flex-start;
                }
                .status-note-icon {
                    flex-shrink: 0;
                    margin-top: 1px;
                    color: var(--muted-foreground);
                }
                .status-note-text {
                    font-size: 0.84rem;
                    color: var(--muted-foreground);
                    line-height: 1.55;
                }
                .status-note-text strong { color: var(--foreground); }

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
                .empty-sub { font-size: 0.84rem; color: var(--muted-foreground); margin: 0 0 1.25rem; }

                /* Footer */
                .fp-footer { display: flex; gap: 0.75rem; flex-wrap: wrap; }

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
                    .f-card-body { padding: 1.5rem; }
                    .f-card-header { padding: 1.25rem 1.5rem; }
                }
            `}</style>

            <div className="fp-page">
                <div className="fp-header">
                    <Link href="/siswa/pengaduan/status" className="back-btn">
                        <ArrowLeft size={14} />
                        Kembali ke Status
                    </Link>
                    <h1 className="page-title">Feedback Admin</h1>
                    <p className="page-subtitle">Respon dan tanggapan dari admin untuk pengaduan #{pengaduan.id_pengaduan}</p>
                </div>

                <div className="fp-wrap">
                    {/* Info Pengaduan */}
                    <div className="f-card">
                        <div className="f-card-header">
                            <div className="f-badge">
                                <FileText size={15} />
                            </div>
                            <div>
                                <p className="f-card-title">Informasi Pengaduan</p>
                                <p className="f-card-desc">Ringkasan pengaduan Anda</p>
                            </div>
                        </div>
                        <div className="f-card-body">
                            <div className="info-grid">
                                <div>
                                    <p className="info-label">ID Pengaduan</p>
                                    <p className="info-value">#{pengaduan.id_pengaduan}</p>
                                </div>
                                <div>
                                    <p className="info-label">Status</p>
                                    <span className={`status-badge ${currentMeta.cls}`}>
                                        {currentMeta.icon}
                                        {currentMeta.label}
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
                        </div>
                    </div>

                    {/* Feedback */}
                    <div className="f-card">
                        <div className="f-card-header">
                            <div className="f-badge">
                                <MessageSquare size={15} />
                            </div>
                            <div>
                                <p className="f-card-title">Feedback dari Admin</p>
                                <p className="f-card-desc">Tanggapan dan solusi dari tim admin</p>
                            </div>
                        </div>
                        <div className="f-card-body">
                            {feedback.length === 0 ? (
                                <div className="empty-wrap">
                                    <div className="empty-icon">
                                        <MessageSquare size={22} strokeWidth={1.5} />
                                    </div>
                                    <p className="empty-title">Belum Ada Feedback</p>
                                    <p className="empty-sub">
                                        Admin belum memberikan tanggapan. Feedback akan muncul setelah pengaduan Anda diproses.
                                    </p>
                                    <span className={`status-badge ${currentMeta.cls}`}>
                                        {currentMeta.icon}
                                        Status: {currentMeta.label}
                                    </span>
                                </div>
                            ) : (
                                <>
                                    <div className="fb-list">
                                    {feedback.map((fb) => (
                                        <div key={fb.id_feedback} className="fb-item">
                                            <div className="fb-top">
                                                <Avatar className="fb-avatar">
                                                    <AvatarFallback>
                                                        {fb.admin ? getInitials(fb.admin.name) : 'AD'}
                                                    </AvatarFallback>
                                                </Avatar>

                                                <div style={{ flex: 1 }}>
                                                    <p className="fb-name">
                                                        {fb.admin?.name || 'Admin'}
                                                    </p>

                                                    <p className="fb-date">
                                                        {fb.tanggal_feedback
                                                            ? formatDate(fb.tanggal_feedback)
                                                            : '-'}
                                                    </p>
                                                </div>

                                                <span className="admin-tag">Admin</span>
                                            </div>

                                            <div className="fb-message">
                                                {fb.pesan_feedback}
                                            </div>
                                        </div>
                                    ))}
                                    </div>

                                    <div className="status-note">
                                        <Info size={16} className="status-note-icon" />
                                        <p className="status-note-text">
                                            Pengaduan Anda saat ini berstatus <strong>"{currentMeta.label}"</strong>. {statusNote}
                                        </p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="fp-footer">
                        <Link href={`/siswa/pengaduan/${pengaduan.id_pengaduan}/riwayat`} className="btn-primary">
                            Lihat Riwayat Status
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