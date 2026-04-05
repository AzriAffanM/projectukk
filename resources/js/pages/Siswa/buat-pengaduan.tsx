import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Upload, CheckCircle, PlusCircle, ArrowLeft, X, ImageIcon } from 'lucide-react';
import { Kategori } from '@/types';

interface Props {
    kategori: Kategori[];
}

export default function BuatPengaduan({ kategori }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        id_kategori: '',
        judul: '',
        deskripsi: '',
        foto: null as File | null,
    });

    const [preview, setPreview] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('foto', file);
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
            setData('foto', file);
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/siswa/pengaduan', { forceFormData: true });
    };

    return (
        <AppLayout>
            <Head title="Buat Pengaduan" />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

                .form-page {
                    font-family: 'DM Sans', sans-serif;
                    min-height: 100vh;
                    padding: 2.5rem 1.5rem;
                }

                .page-header {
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
                .back-btn:hover {
                    background: var(--accent);
                    color: var(--foreground);
                }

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
                    font-weight: 400;
                    margin: 0;
                }

                .form-card {
                    max-width: 680px;
                    margin: 0 auto;
                    background: var(--card);
                    border: 1px solid var(--border);
                    border-radius: 16px;
                    overflow: hidden;
                }

                .form-card-header {
                    padding: 1.75rem 2rem 1.5rem;
                    border-bottom: 1px solid var(--border);
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }

                .step-badge {
                    width: 32px;
                    height: 32px;
                    border-radius: 8px;
                    background: var(--foreground);
                    color: var(--background);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.75rem;
                    font-weight: 600;
                    flex-shrink: 0;
                }

                .form-card-title {
                    font-size: 1rem;
                    font-weight: 600;
                    margin: 0;
                }

                .form-card-desc {
                    font-size: 0.82rem;
                    color: var(--muted-foreground);
                    margin: 0;
                }

                .form-body {
                    padding: 2rem;
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                .form-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1.25rem;
                }

                @media (max-width: 560px) {
                    .form-row { grid-template-columns: 1fr; }
                    .page-title { font-size: 1.9rem; }
                    .form-body { padding: 1.5rem; }
                    .form-card-header { padding: 1.5rem; }
                }

                .field-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .field-label {
                    font-size: 0.82rem;
                    font-weight: 500;
                    color: var(--foreground);
                    display: flex;
                    align-items: center;
                    gap: 0.3rem;
                }

                .field-label .required {
                    color: #ef4444;
                    font-size: 0.75rem;
                }

                .field-error {
                    font-size: 0.76rem;
                    color: #ef4444;
                    margin-top: 0.1rem;
                }

                .drop-zone {
                    border: 1.5px dashed var(--border);
                    border-radius: 12px;
                    padding: 2rem 1.5rem;
                    text-align: center;
                    transition: all 0.2s ease;
                    cursor: pointer;
                    position: relative;
                }

                .drop-zone.active {
                    border-color: var(--primary);
                    background: color-mix(in srgb, var(--primary) 5%, transparent);
                }

                .drop-zone:hover {
                    border-color: var(--muted-foreground);
                }

                .drop-zone-icon {
                    width: 44px;
                    height: 44px;
                    border-radius: 10px;
                    background: var(--muted);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 1rem;
                }

                .drop-zone-title {
                    font-size: 0.88rem;
                    font-weight: 500;
                    margin: 0 0 0.25rem;
                }

                .drop-zone-hint {
                    font-size: 0.78rem;
                    color: var(--muted-foreground);
                    margin: 0 0 1rem;
                }

                .preview-wrap {
                    position: relative;
                    display: inline-block;
                }

                .preview-img {
                    max-height: 200px;
                    max-width: 100%;
                    border-radius: 10px;
                    object-fit: cover;
                    display: block;
                    margin: 0 auto;
                }

                .remove-btn {
                    position: absolute;
                    top: -8px;
                    right: -8px;
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    background: #ef4444;
                    color: white;
                    border: none;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.7rem;
                }

                .file-meta {
                    font-size: 0.75rem;
                    color: var(--muted-foreground);
                    margin-top: 0.5rem;
                }

                .divider {
                    height: 1px;
                    background: var(--border);
                    margin: 0;
                }

                .form-footer {
                    padding: 1.5rem 2rem;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                }

                @media (max-width: 480px) {
                    .form-footer { padding: 1.25rem 1.5rem; flex-direction: column-reverse; }
                    .form-footer button { width: 100%; }
                }

                .btn-reset {
                    font-size: 0.85rem;
                    font-weight: 500;
                    color: var(--muted-foreground);
                    background: transparent;
                    border: 1px solid var(--border);
                    padding: 0.55rem 1.2rem;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.15s;
                    font-family: 'DM Sans', sans-serif;
                }
                .btn-reset:hover { background: var(--muted); color: var(--foreground); }
                .btn-reset:disabled { opacity: 0.5; cursor: not-allowed; }

                .btn-submit {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-size: 0.85rem;
                    font-weight: 600;
                    color: var(--primary-foreground);
                    background: var(--foreground);
                    border: none;
                    padding: 0.6rem 1.5rem;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: opacity 0.15s;
                    font-family: 'DM Sans', sans-serif;
                }
                .btn-submit:hover { opacity: 0.88; }
                .btn-submit:disabled { opacity: 0.5; cursor: not-allowed; }

                .success-banner {
                    max-width: 680px;
                    margin: 0 auto 1.25rem;
                    padding: 0.9rem 1.25rem;
                    background: color-mix(in srgb, #22c55e 10%, transparent);
                    border: 1px solid color-mix(in srgb, #22c55e 30%, transparent);
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    gap: 0.6rem;
                    font-size: 0.85rem;
                    color: #16a34a;
                    font-weight: 500;
                }

                /* Override shadcn input/select sizing */
                .form-body input,
                .form-body textarea {
                    font-family: 'DM Sans', sans-serif;
                    font-size: 0.875rem;
                }
            `}</style>

            <div className="form-page">
                <div className="page-header">
                    <Link href="/dashboard" className="back-btn">
                        <ArrowLeft size={14} />
                        Kembali ke Dashboard
                    </Link>
                    <h1 className="page-title">Buat Pengaduan</h1>
                    <p className="page-subtitle">Laporkan masalah atau keluhan Anda terkait sarana sekolah</p>
                </div>

                <div className="form-card">
                    <div className="form-card-header">
                        <div className="step-badge">
                            <PlusCircle size={15} />
                        </div>
                        <div>
                            <p className="form-card-title">Form Pengaduan Baru</p>
                            <p className="form-card-desc">Isi semua field yang bertanda bintang (*)</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-body">
                            {/* Row 1: Kategori & Judul */}
                            <div className="form-row">
                                <div className="field-group">
                                    <label className="field-label">
                                        Kategori <span className="required">*</span>
                                    </label>
                                    <Select
                                        value={data.id_kategori}
                                        onValueChange={(value) => setData('id_kategori', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih kategori..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {kategori.map((kat) => (
                                                <SelectItem key={kat.id_kategori} value={kat.id_kategori.toString()}>
                                                    {kat.nama_kategori}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.id_kategori && <p className="field-error">{errors.id_kategori}</p>}
                                </div>

                                <div className="field-group">
                                    <label className="field-label" htmlFor="judul">
                                        Judul Pengaduan <span className="required">*</span>
                                    </label>
                                    <Input
                                        id="judul"
                                        value={data.judul}
                                        onChange={(e) => setData('judul', e.target.value)}
                                        placeholder="Tulis judul singkat..."
                                    />
                                    {errors.judul && <p className="field-error">{errors.judul}</p>}
                                </div>
                            </div>

                            {/* Deskripsi */}
                            <div className="field-group">
                                <label className="field-label" htmlFor="deskripsi">
                                    Deskripsi <span className="required">*</span>
                                </label>
                                <Textarea
                                    id="deskripsi"
                                    value={data.deskripsi}
                                    onChange={(e) => setData('deskripsi', e.target.value)}
                                    placeholder="Jelaskan secara detail masalah yang Anda alami — lokasi, kondisi, dan dampaknya..."
                                    rows={5}
                                />
                                {errors.deskripsi && <p className="field-error">{errors.deskripsi}</p>}
                            </div>

                            {/* Upload Foto */}
                            <div className="field-group">
                                <label className="field-label">
                                    Foto Bukti <span style={{ color: 'var(--muted-foreground)', fontWeight: 400 }}>(Opsional)</span>
                                </label>

                                <div
                                    className={`drop-zone ${dragActive ? 'active' : ''}`}
                                    onDragEnter={handleDrag}
                                    onDragLeave={handleDrag}
                                    onDragOver={handleDrag}
                                    onDrop={handleDrop}
                                    onClick={() => !preview && document.getElementById('foto-upload')?.click()}
                                >
                                    {preview ? (
                                        <div className="preview-wrap">
                                            <img src={preview} alt="Preview" className="preview-img" />
                                            <button
                                                type="button"
                                                className="remove-btn"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setData('foto', null);
                                                    setPreview(null);
                                                }}
                                            >
                                                <X size={12} />
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="drop-zone-icon">
                                                <ImageIcon size={20} strokeWidth={1.5} />
                                            </div>
                                            <p className="drop-zone-title">Drag & drop foto di sini</p>
                                            <p className="drop-zone-hint">atau klik untuk memilih dari perangkat</p>
                                            <Button type="button" variant="outline" size="sm"
                                                onClick={(e) => { e.stopPropagation(); document.getElementById('foto-upload')?.click(); }}
                                            >
                                                <Upload size={14} className="mr-1.5" />
                                                Pilih File
                                            </Button>
                                        </>
                                    )}
                                    <input
                                        id="foto-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                        style={{ display: 'none' }}
                                    />
                                </div>
                                <p className="file-meta">Format: JPEG, PNG, JPG, GIF — Maks. 2MB</p>
                                {errors.foto && <p className="field-error">{errors.foto}</p>}
                            </div>
                        </div>

                        <div className="divider" />

                        <div className="form-footer">
                            <button
                                type="button"
                                className="btn-reset"
                                onClick={() => { reset(); setPreview(null); }}
                                disabled={processing}
                            >
                                Reset Form
                            </button>
                            <button type="submit" className="btn-submit" disabled={processing}>
                                {processing ? (
                                    <>
                                        <Loader2 size={15} className="animate-spin" />
                                        Mengirim...
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle size={15} />
                                        Kirim Pengaduan
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}