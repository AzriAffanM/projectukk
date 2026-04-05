import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '../../layouts/admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
    Users, Search, Mail, Shield, Calendar, Clock, CheckCircle
} from 'lucide-react';

interface User {
    id_user: number;
    nama: string;
    email: string;
    role: string;
    kelas?: string;
    created_at: string;
    pengaduan_count?: number;
    last_login?: string;
}

interface Props {
    users: User[];
}

const ManajemenUser: React.FC<Props> = ({ users = [] }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');

    const filteredUsers = users.filter(user => {
        const matchesSearch =
            user.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter === 'all' || user.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    const getRoleColor = (role: string) => {
        switch (role) {
            case 'admin': return 'bg-purple-100 text-purple-800';
            case 'siswa': return 'bg-blue-100 text-blue-800';
            default:      return 'bg-gray-100 text-gray-800';
        }
    };

    const getRoleIcon = (role: string) =>
        role === 'admin'
            ? <Shield className="h-3 w-3" />
            : <Users className="h-3 w-3" />;

    const stats = {
        total:  users.length,
        admin:  users.filter(u => u.role === 'admin').length,
        siswa:  users.filter(u => u.role === 'siswa').length,
        activeToday: users.filter(u => {
            if (!u.last_login) return false;
            return new Date(u.last_login).toDateString() === new Date().toDateString();
        }).length,
    };

    return (
        <AdminLayout>
            <Head title="Manajemen User" />
            <div className="p-6 space-y-6">

                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-black leading-tight">Manajemen User</h1>
                    <p className="text-muted-foreground">Daftar pengguna yang terdaftar dalam sistem</p>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total User</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total}</div>
                            <p className="text-xs text-muted-foreground">Semua pengguna</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Admin</CardTitle>
                            <Shield className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-purple-600">{stats.admin}</div>
                            <p className="text-xs text-muted-foreground">Administrator</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Siswa</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">{stats.siswa}</div>
                            <p className="text-xs text-muted-foreground">Pelajar</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Aktif Hari Ini</CardTitle>
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">{stats.activeToday}</div>
                            <p className="text-xs text-muted-foreground">Login hari ini</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Search & Filter */}
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                                <Input
                                    placeholder="Cari user berdasarkan nama atau email..."
                                    className="pl-10"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <select
                                className="px-3 py-2 border border-gray-300 rounded-md text-white bg-black shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                            >
                                <option value="all">Semua Role</option>
                                <option value="admin">Admin</option>
                                <option value="siswa">Siswa</option>
                            </select>
                        </div>
                    </CardContent>
                </Card>

                {/* User List */}
                <Card>
                    <CardHeader>
                        <CardTitle>Daftar User</CardTitle>
                        <CardDescription>
                            Menampilkan {filteredUsers.length} dari {users.length} pengguna
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {filteredUsers.length > 0 ? (
                            <div className="space-y-4">
                                {filteredUsers.map((user) => (
                                    <div key={user.id_user} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                                        <div className="flex items-start gap-4">
                                            {/* Avatar */}
                                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                                                <span className="text-gray-600 font-medium text-sm">
                                                    {user.nama.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                                                </span>
                                            </div>

                                            {/* Info */}
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-semibold">{user.nama}</h3>
                                                    <Badge className={getRoleColor(user.role)}>
                                                        {getRoleIcon(user.role)}
                                                        <span className="ml-1">{user.role}</span>
                                                    </Badge>
                                                    {user.kelas && (
                                                        <Badge variant="outline">Kelas {user.kelas}</Badge>
                                                    )}
                                                </div>
                                                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        <Mail className="h-3.5 w-3.5" />
                                                        {user.email}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="h-3.5 w-3.5" />
                                                        Bergabung: {new Date(user.created_at).toLocaleDateString('id-ID')}
                                                    </span>
                                                    {user.last_login && (
                                                        <span className="flex items-center gap-1">
                                                            <Clock className="h-3.5 w-3.5" />
                                                            Login: {new Date(user.last_login).toLocaleDateString('id-ID')}
                                                        </span>
                                                    )}
                                                </div>
                                                {user.pengaduan_count !== undefined && (
                                                    <p className="text-sm text-muted-foreground mt-1">
                                                        {user.pengaduan_count} pengaduan dibuat
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 text-muted-foreground">
                                <Users className="h-12 w-12 mx-auto mb-4 opacity-40" />
                                <p className="font-medium">
                                    {searchTerm || roleFilter !== 'all' ? 'Tidak ada user ditemukan' : 'Belum ada user'}
                                </p>
                                <p className="text-sm mt-1">
                                    {searchTerm || roleFilter !== 'all'
                                        ? 'Coba ubah filter atau kata kunci pencarian'
                                        : 'User akan muncul setelah mendaftar melalui halaman login'}
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
};

export default ManajemenUser;