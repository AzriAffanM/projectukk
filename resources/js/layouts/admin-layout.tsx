import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Link, useForm } from '@inertiajs/react';
import { 
  HomeIcon, 
  DocumentTextIcon, 
  ChartBarIcon, 
  TagIcon, 
  ClipboardDocumentListIcon,
  UserGroupIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
  AcademicCapIcon,
  WrenchScrewdriverIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  CheckCircleIcon,
  Squares2X2Icon,
  CalendarDaysIcon,
  MapPinIcon,
  BuildingLibraryIcon,
  BellIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

interface AdminLayoutProps {
  children: React.ReactNode;
  title?: string;
  stats?: {
    totalPengaduan: number;
    pengaduanHariIni: number;
    menunggu: number;
    diproses: number;
    selesai: number;
    pertumbuhan: number;
    rataWaktuPenyelesaian: number;
  };
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, title = "Dashboard", stats }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { post } = useForm();

  const menuSections = [
    {
      title: 'Menu Utama',
      items: [
        { name: 'Dashboard', href: '/admin/dashboard', icon: Squares2X2Icon, badge: null, badgeColor: '' },
        { name: 'Pengaduan Masuk', href: '/admin/pengaduan', icon: DocumentTextIcon, badge: 'baru', badgeColor: 'bg-red-500' },
      ],
    },
    {
      title: 'Manajemen Sarana',
      items: [
        { name: 'Kategori Sarana', href: '/admin/kategori', icon: TagIcon, badge: null, badgeColor: '' },
      ],
    },
    {
      title: 'Laporan & Analisis',
      items: [
        { name: 'Statistik', href: '/admin/statistik', icon: ChartBarIcon, badge: null, badgeColor: '' },
        { name: 'Laporan Periode', href: '/admin/laporan', icon: CalendarDaysIcon, badge: null, badgeColor: '' },
      ],
    },
    {
      title: 'Sistem',
      items: [
        { name: 'Manajemen User', href: '/admin/users', icon: UserGroupIcon, badge: null, badgeColor: '' },
        { name: 'Pengaturan', href: '/admin/pengaturan', icon: Cog6ToothIcon, badge: null, badgeColor: '' },
      ],
    },
  ];

  const isActive = (href: string) => window.location.pathname === href;

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Header Brand */}
      <div className="relative p-5 border-b border-slate-700/50">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-2 right-4 w-20 h-20 border-2 border-white rounded-full" />
          <div className="absolute bottom-2 left-2 w-12 h-12 border-2 border-white rounded-lg rotate-12" />
        </div>
        <div className="relative flex items-center space-x-3">
          <div className="relative">
            <div className="w-11 h-11 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <AcademicCapIcon className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-800" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">SIPRAS</h1>
            <p className="text-[11px] text-slate-400 font-medium tracking-wide uppercase">
              Pengaduan Sarana Sekolah
            </p>
          </div>
          {/* Close button (mobile only) */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden ml-auto p-1.5 rounded-lg hover:bg-slate-700/60 transition-colors"
          >
            <XMarkIcon className="w-5 h-5 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-4 py-3 border-b border-slate-700/50">
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-slate-700/40 rounded-lg p-2 text-center">
            <p className="text-lg font-bold text-amber-400">{stats?.pengaduanHariIni || 0}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Baru</p>
          </div>
          <div className="bg-slate-700/40 rounded-lg p-2 text-center">
            <p className="text-lg font-bold text-blue-400">{stats?.diproses || 0}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Proses</p>
          </div>
          <div className="bg-slate-700/40 rounded-lg p-2 text-center">
            <p className="text-lg font-bold text-emerald-400">{stats?.selesai || 0}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Selesai</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav 
      className="flex-1 px-3 py-4 space-y-5 overflow-y-auto"
      style={{
        msOverflowStyle: 'none',
        scrollbarWidth: 'none',
      }}
    >
      <style>{`
        nav::-webkit-scrollbar {
          display: none;
        }
      `}
      </style>
        {menuSections.map((section) => (
          <div key={section.title}>
            <h3 className="px-3 mb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
              {section.title}
            </h3>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`
                      relative flex items-center px-3 py-2.5 text-sm rounded-lg transition-all duration-200 group
                      ${active
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
                      }
                    `}
                  >
                    {active && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-emerald-400 rounded-r-full" />
                    )}
                    <div className={`
                      flex items-center justify-center w-8 h-8 rounded-lg mr-3 transition-colors
                      ${active ? 'bg-emerald-500/20' : 'bg-slate-700/50 group-hover:bg-slate-600/50'}
                    `}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-[13px]">{item.name}</span>
                    {item.badge && (
                      <span className={`ml-auto px-2 py-0.5 text-[10px] font-bold rounded-full text-white ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    )}
                    {active && <div className="ml-auto w-1.5 h-1.5 bg-emerald-400 rounded-full" />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Section */}
      <div className="relative p-4 border-t border-slate-700/50">
        <div className="flex items-center space-x-3 mb-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center ring-2 ring-slate-700">
              <span className="text-white font-bold text-sm">AD</span>
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-800" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">Admin Sekolah</p>
            <p className="text-[11px] text-slate-400 truncate">admin@sekolah.sch.id</p>
          </div>
        </div>
        <button
          onClick={() => post('/logout')}
          className="w-full flex items-center justify-center px-4 py-2.5 text-sm font-medium text-red-400 bg-red-500/10 rounded-lg hover:bg-red-500/20 hover:text-red-300 transition-all duration-200 border border-red-500/10 hover:border-red-500/20"
        >
          <ArrowRightOnRectangleIcon className="w-4 h-4 mr-2" />
          Keluar Sistem
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Head title={`${title} - SIPRAS`} />

      <div className="min-h-screen bg-slate-100">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden transition-opacity"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Mobile sidebar */}
        <div className={`
          fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 ease-in-out lg:hidden
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          {renderSidebarContent()}
        </div>

        {/* Desktop sidebar */}
        <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col lg:z-30">
          {renderSidebarContent()}
        </div>

        {/* Main content */}
        <div className="lg:pl-72">
          {/* Top bar - Mobile */}
          <div className="lg:hidden sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200">
            <div className="flex items-center justify-between px-4 py-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <Bars3Icon className="w-6 h-6" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
                  <AcademicCapIcon className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-bold text-slate-900">SIPRAS</span>
              </div>
              <button className="relative p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors">
                <BellIcon className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>
            </div>
          </div>

          {/* Top bar - Desktop */}
          <div className="hidden lg:block sticky top-0 z-20">
            <div className="bg-white/80 backdrop-blur-md border-b border-slate-200">
              <div className="flex items-center justify-between px-6 py-3">
                <div className="flex items-center space-x-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
                    <p className="text-xs text-slate-500">Sistem Pengaduan Sarana Sekolah</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {/* User dropdown area */}
                  <div className="flex items-center space-x-3 pl-3 border-l border-slate-200">
                    <div className="w-9 h-9 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xs">AD</span>
                    </div>
                    <div className="hidden xl:block">
                      <p className="text-sm font-medium text-slate-900">Admin Sekolah</p>
                      <p className="text-[11px] text-slate-500">Administrator</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Page content */}
          <main className="p-4 lg:p-6">
            {children}
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminLayout;