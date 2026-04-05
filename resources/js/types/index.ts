import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    url: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    [key: string]: unknown;
}

export interface User {
    id: number;
    id_user?: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    role?: string;
    kelas?: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface Kategori {
    id_kategori: number;
    nama_kategori: string;
    deskripsi?: string;
    created_at: string;
    updated_at: string;
}

export interface Pengaduan {
    id_pengaduan: number;
    id_user: number;
    id_kategori: number;
    judul: string;
    deskripsi: string;
    tanggal_pengaduan: string;
    status: 'menunggu' | 'diproses' | 'selesai';
    foto?: string;
    created_at: string;
    updated_at: string;
    kategori?: Kategori;
    feedback?: Feedback[];
    histori?: HistoriPengaduan[];
}

export interface Feedback {
    id_feedback: number;
    id_pengaduan: number;
    dibuat_oleh: number;
    pesan_feedback: string;
    tanggal_feedback: string;
    created_at: string;
    updated_at: string;
    pengaduan?: Pengaduan;

    admin?: {
        name: string;
        avatar?: string | null;
    };
}

export interface HistoriPengaduan {
    id_histori: number;
    id_pengaduan: number;
    status: 'menunggu' | 'diproses' | 'selesai';
    keterangan?: string;
    tanggal_update: string;
    created_at: string;
    updated_at: string;
    pengaduan?: Pengaduan;
}
