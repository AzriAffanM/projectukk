<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Http\Controllers\Siswa\PengaduanController;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\ReportController;
use App\Models\Kategori;

// ============================================================
// ROOT
// ============================================================
Route::get('/', fn() => redirect()->route('login'));

// ============================================================
// AUTH REQUIRED
// ============================================================
Route::middleware(['auth'])->group(function () {

    // ──────────────────────────────────────────────────────────
    // SISWA — Dashboard
    // ──────────────────────────────────────────────────────────
    Route::get('/dashboard', [PengaduanController::class, 'dashboardPage'])
        ->name('dashboard');

    // ──────────────────────────────────────────────────────────
    // SISWA — Pengaduan
    // ──────────────────────────────────────────────────────────
    Route::prefix('siswa')->name('siswa.')->group(function () {

        // Buat pengaduan
        Route::get('/pengaduan/buat', function () {
            return Inertia::render('Siswa/buat-pengaduan', [
                'kategori' => Kategori::all(),
            ]);
        })->name('pengaduan.buat');

        Route::post('/pengaduan', [PengaduanController::class, 'store'])
            ->name('pengaduan.store');

        // Status & detail
        Route::get('/pengaduan/status', [PengaduanController::class, 'indexPage'])
            ->name('pengaduan.index');

        // Edit
        Route::get('/pengaduan/{id}/edit', [PengaduanController::class, 'editPage'])
            ->name('pengaduan.edit');

        Route::get('/pengaduan/{id}/edit-simple', [PengaduanController::class, 'editPageSimple'])
            ->name('pengaduan.edit-simple');

        Route::patch('/pengaduan/{id}/update', [PengaduanController::class, 'update'])
            ->name('pengaduan.update');

        // Hapus
        Route::delete('/pengaduan/{id}', [PengaduanController::class, 'destroy'])
            ->name('pengaduan.destroy');

        // Riwayat & feedback
        Route::get('/pengaduan/{id}/riwayat', [PengaduanController::class, 'riwayatPage'])
            ->name('pengaduan.riwayat');

        Route::get('/pengaduan/{id}/feedback', [PengaduanController::class, 'feedbackPage'])
            ->name('pengaduan.feedback');

        // Storage proxy (akses file dari storage/app/public)
        Route::get('/storage/{path}', function ($path) {
            $fullPath = storage_path('app/public/' . $path);
            abort_unless(file_exists($fullPath), 404);
            return response()->file($fullPath, [
                'Content-Type'  => mime_content_type($fullPath),
                'Cache-Control' => 'public, max-age=31536000',
            ]);
        })->where('path', '.*')->name('storage.file');
    });

    // ──────────────────────────────────────────────────────────
    // ADMIN
    // ──────────────────────────────────────────────────────────
    Route::middleware(['admin'])->prefix('admin')->name('admin.')->group(function () {

        Route::get('/laporan', [ReportController::class, 'index'])
         ->name('laporan');

        // Dashboard
        Route::get('/dashboard', [AdminController::class, 'dashboard'])
            ->name('dashboard');

        // ── Pengaduan ─────────────────────────────────────────
        Route::get('/pengaduan', function () {
            $pengaduan = \App\Models\Pengaduan::with(['user', 'kategori'])
                ->orderBy('created_at', 'desc')
                ->get();
            return inertia('Admin/pengaduan-list', ['pengaduan' => $pengaduan]);
        })->name('pengaduan');

        Route::get('/pengaduan/{id}', function ($id) {
            $pengaduan = \App\Models\Pengaduan::with(['user', 'kategori', 'feedback'])
                ->where('id_pengaduan', $id)
                ->firstOrFail();
            return inertia('Admin/pengaduan-detail', ['pengaduan' => $pengaduan]);
        })->name('pengaduan.detail');

        Route::patch('/pengaduan/{id}', function ($id, Request $request) {
            $request->validate(['status' => 'required|in:menunggu,diproses,selesai']);

            $pengaduan    = \App\Models\Pengaduan::findOrFail($id);
            $oldStatus    = $pengaduan->status;
            $pengaduan->status = $request->status;
            $pengaduan->save();

            \App\Models\HistoriPengaduan::create([
                'id_pengaduan'   => $id,
                'status'         => $request->status,
                'keterangan'     => 'Status diubah dari ' . $oldStatus . ' menjadi ' . $request->status,
                'tanggal_update' => now(),
            ]);

            return redirect()->back()->with('success', 'Status berhasil diperbarui');
        })->name('pengaduan.update');

        // ── Kategori CRUD ─────────────────────────────────────
        Route::get('/kategori', function () {
            $kategori = \App\Models\Kategori::withCount('pengaduan')
                ->orderBy('created_at', 'desc')
                ->get();
            return inertia('Admin/kategori-page', ['kategori' => $kategori]);
        })->name('kategori');

        Route::post('/kategori', function (Request $request) {
            $request->validate(['nama_kategori' => 'required|string|max:255']);
            \App\Models\Kategori::create([
                'nama_kategori' => $request->nama_kategori,
                'deskripsi'     => $request->deskripsi,
            ]);
            return redirect()->back()->with('success', 'Kategori berhasil ditambah');
        })->name('kategori.store');

        Route::patch('/kategori/{id}', function ($id, Request $request) {
            $request->validate(['nama_kategori' => 'required|string|max:255']);
            \App\Models\Kategori::findOrFail($id)->update([
                'nama_kategori' => $request->nama_kategori,
                'deskripsi'     => $request->deskripsi,
            ]);
            return redirect()->back()->with('success', 'Kategori berhasil diperbarui');
        })->name('kategori.update');

        Route::delete('/kategori/{id}', function ($id) {
            \App\Models\Kategori::findOrFail($id)->delete();
            return redirect()->back()->with('success', 'Kategori berhasil dihapus');
        })->name('kategori.destroy');

        // ── Statistik ─────────────────────────────────────────
        Route::get('/statistik', function () {
            $totalPengaduan   = \App\Models\Pengaduan::count();
            $pengaduanHariIni = \App\Models\Pengaduan::whereDate('created_at', today())->count();
            $menunggu         = \App\Models\Pengaduan::where('status', 'menunggu')->count();
            $diproses         = \App\Models\Pengaduan::where('status', 'diproses')->count();
            $selesai          = \App\Models\Pengaduan::where('status', 'selesai')->count();

            $bulanLalu = \App\Models\Pengaduan::whereMonth('created_at', now()->subMonth()->month)
                ->whereYear('created_at', now()->subMonth()->year)->count();
            $bulanIni  = \App\Models\Pengaduan::whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)->count();
            $pertumbuhan = $bulanLalu > 0
                ? round((($bulanIni - $bulanLalu) / $bulanLalu) * 100, 1)
                : 0;

            $totalWaktu  = 0;
            $countSelesai = 0;
            foreach (\App\Models\Pengaduan::where('status', 'selesai')->get() as $p) {
                if ($p->tanggal_pengaduan) {
                    $tgl = \Carbon\Carbon::parse($p->tanggal_pengaduan);
                    if ($p->updated_at > $tgl) {
                        $totalWaktu += $tgl->diffInDays($p->updated_at);
                        $countSelesai++;
                    }
                }
            }
            $rataWaktu = $countSelesai > 0 ? round($totalWaktu / $countSelesai, 1) : 0;

            $stats = [
                'totalPengaduan'       => $totalPengaduan,
                'pengaduanHariIni'     => $pengaduanHariIni,
                'menunggu'             => $menunggu,
                'diproses'             => $diproses,
                'selesai'              => $selesai,
                'pertumbuhan'          => $pertumbuhan,
                'rataWaktuPenyelesaian'=> $rataWaktu,
            ];

            $monthlyData = [];
            for ($i = 5; $i >= 0; $i--) {
                $bulan = now()->subMonths($i);
                $monthlyData[] = [
                    'bulan'  => $bulan->format('M'),
                    'jumlah' => \App\Models\Pengaduan::whereMonth('created_at', $bulan->month)
                        ->whereYear('created_at', $bulan->year)->count(),
                ];
            }

            $kategoriData = \DB::table('pengaduan')
                ->join('kategori', 'pengaduan.id_kategori', '=', 'kategori.id_kategori')
                ->select('kategori.nama_kategori as nama', \DB::raw('count(*) as jumlah'))
                ->groupBy('kategori.nama_kategori')
                ->orderBy('jumlah', 'desc')
                ->take(5)
                ->get()
                ->map(fn($k) => [
                    'nama'       => $k->nama,
                    'jumlah'     => $k->jumlah,
                    'persentase' => $totalPengaduan > 0
                        ? round(($k->jumlah / $totalPengaduan) * 100, 1)
                        : 0,
                ]);

            return inertia('Admin/statistik-page', [
                'stats'        => $stats,
                'monthlyData'  => $monthlyData,
                'kategoriData' => $kategoriData,
            ]);
        })->name('statistik');

                Route::get('/users', function() {
            $users = \App\Models\User::withCount('pengaduan')
                ->orderBy('created_at', 'desc')
                ->get();
            return inertia('Admin/manajemen-user', [
                'users' => $users
            ]);
        })->name('users');

        Route::post('/pengaduan/{id}/feedback', [AdminController::class, 'storeFeedback'])
            ->name('pengaduan.feedback.store');

        Route::patch('/pengaduan/{id}/status', [AdminController::class, 'updateStatus'])
            ->name('pengaduan.status.update');

        // ── Pengaturan ────────────────────────────────────────
        Route::get('/pengaturan', fn() => inertia('Admin/pengaturan'))
            ->name('pengaturan');
    });

    // ──────────────────────────────────────────────────────────
    // STORAGE — Foto pengaduan (akses langsung via storage path)
    // ──────────────────────────────────────────────────────────
    Route::get('/pengaduan-foto/{filename}', function ($filename) {
        $fullPath = storage_path('app/public/pengaduan/' . $filename);
        abort_unless(file_exists($fullPath), 404);
        return response()->file($fullPath, [
            'Content-Type'  => mime_content_type($fullPath),
            'Cache-Control' => 'public, max-age=31536000',
        ]);
    })->name('pengaduan.foto');
});