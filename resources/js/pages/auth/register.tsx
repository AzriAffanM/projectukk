import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface RegisterForm {
    nama: string;
    email: string;
    password: string;
    password_confirmation: string;
    role: string;
    kelas: string;
}

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm<RegisterForm>({
        nama: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: '',
        kelas: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-700 to-indigo-800 p-4">
            <Head title="Register" />
    
            <div className="w-full max-w-lg bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl p-8">
                {/* Header */}
                <div className="text-center mb-6">
                    <div className="flex justify-center mb-3">
                        <img src="/images/smkn4.png" alt="Logo SMKN 4 Bandung" className="h-25 w-auto" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Daftar Akun
                    </h1>
                    <p className="text-sm text-gray-500">
                        Sistem Pengaduan Sarana Sekolah
                    </p>
                </div>
    
                {/* Form */}
                <form className="flex flex-col gap-5" onSubmit={submit}>
                    {/* Nama */}
                    <div>
                        <Label className="text-black">Nama Lengkap</Label>
                        <Input name="nama"
                            className="bg-gray text-black"
                            value={data.nama}
                            onChange={(e) => setData('nama', e.target.value)}
                            placeholder="Masukkan nama lengkap"
                        />
                        <InputError message={errors.nama} />
                    </div>
    
                    {/* Email */}
                    <div>
                        <Label className="text-black">Email</Label>
                        <Input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="email@sekolah.sch.id"
                        />
                        <InputError message={errors.email} />
                    </div>
    
                    {/* Role */}
                    <div>
                        <Label className="text-black">Daftar Sebagai</Label>
                        <select
                            className="w-full border rounded-lg p-2 mt-1 text-black"
                            value={data.role}
                            onChange={(e) => setData('role', e.target.value)}
                        >
                            <option value="" >Pilih Role</option>
                            <option value="siswa">Siswa</option>
                            <option value="admin">Admin</option>
                        </select>
                        <InputError message={errors.role} />
                    </div>
    
                    {/* Kelas */}
                    <div>
                        <Label className="text-black">Kelas</Label>
                        <Input
                            className="bg-gray text-black"
                            value={data.kelas}
                            onChange={(e) => setData('kelas', e.target.value)}
                            placeholder="Contoh: XI RPL 1"
                        />
                        <InputError message={errors.kelas} />
                    </div>
    
                    {/* Password */}
                    <div>
                        <Label className="text-black">Password</Label>
                        <Input
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="••••••••"
                        />
                        <InputError message={errors.password} />
                    </div>
    
                    {/* Confirm */}
                    <div>
                        <Label className="text-black">Konfirmasi Password</Label>
                        <Input
                            className="bg-gray text-black"
                            type="password"
                            value={data.password_confirmation}
                            onChange={(e) =>
                                setData('password_confirmation', e.target.value)
                            }
                            placeholder="Ulangi password"
                        />
                        <InputError message={errors.password_confirmation} />
                    </div>
    
                    {/* Button */}
                    <Button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg mt-2"
                        disabled={processing}
                    >
                        {processing && (
                            <LoaderCircle className="h-4 w-4 animate-spin mr-2" />
                        )}
                        Daftar Sekarang
                    </Button>
                </form>
    
                {/* Footer */}
                <div className="text-center text-sm text-gray-500 mt-6">
                    Sudah punya akun?{" "}
                    <TextLink
                        href={route('login')}
                        className="text-blue-600 hover:underline"
                    >
                        Masuk
                    </TextLink>
                </div>
            </div>
        </div>
    );
}
