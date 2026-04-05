import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface LoginForm {
    email: string;
    password: string;
    remember: boolean;
}

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<LoginForm>({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-700 to-indigo-800 p-4">
            <Head title="Login" />
    
            <div className="w-full max-w-md bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl p-8">
                {/* Header */}
                <div className="text-center mb-6">
                    <div className="flex justify-center mb-3">
                        <img src="/images/smkn4.png" alt="Logo SMKN 4 Bandung" className="h-25 w-auto" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Sistem Pengaduan Sarana
                    </h1>
                    <p className="text-sm text-gray-500">
                        Laporkan kerusakan fasilitas sekolah dengan mudah
                    </p>
                </div>
    
                {/* Form */}
                <form className="flex flex-col gap-5" onSubmit={submit}>
                    {/* Email */}
                    <div>
                    <Label htmlFor="email" className="text-black">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            required
                            autoFocus
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="admin@sekolah.sch.id"
                            className="mt-1"
                        />
                        <InputError message={errors.email} />
                    </div>
    
                    {/* Password */}
                    <div>
                        <div className="flex justify-between">
                            <Label htmlFor="password" className="text-black">Password</Label>
                            {canResetPassword && (
                                <TextLink
                                    href={route('password.request')}
                                    className="text-xs text-blue-600 hover:underline"
                                >
                                    Lupa password?
                                </TextLink>
                            )}
                        </div>
    
                        <Input
                            id="password"
                            type="password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="••••••••"
                            className="mt-1"
                        />
                        <InputError message={errors.password} />
                    </div>
    
                    {/* Remember */}
                    <div className="flex items-center gap-2 text-sm">
                        <Checkbox
                            id="remember"
                            checked={data.remember}
                            onCheckedChange={(value) =>
                                setData('remember', Boolean(value))
                            }
                        />
                        <Label htmlFor="remember"  className="text-black">Ingat saya</Label>
                    </div>
    
                    {/* Button */}
                    <Button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white font-semibold py-2 rounded-lg"
                        disabled={processing}
                    >
                        {processing && (
                            <LoaderCircle className="h-4 w-4 animate-spin mr-2" />
                        )}
                        Masuk
                    </Button>
                </form>
    
                {/* Footer */}
                <div className="text-center text-sm text-gray-500 mt-6">
                    Belum punya akun?{" "}
                    <TextLink
                        href={route('register')}
                        className="text-blue-600 hover:underline"
                    >
                        Daftar
                    </TextLink>
                </div>
            </div>
        </div>
    );
}
