'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Fingerprint,
  Map,
  TrendingUp,
  AlertTriangle,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/enrollments', label: 'Enrollments', icon: Users },
  { href: '/demographics', label: 'Demographics', icon: UserCheck },
  { href: '/biometrics', label: 'Biometrics', icon: Fingerprint },
  { href: '/map', label: 'Heatmap', icon: Map },
  { href: '/forecast', label: 'Forecasting', icon: TrendingUp },
  { href: '/anomalies', label: 'Anomalies', icon: AlertTriangle },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-800 border border-slate-700 rounded-lg"
      >
        {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 80 : 240 }}
        className={cn(
          'fixed left-0 top-0 h-full z-40 bg-slate-900/95 backdrop-blur-xl border-r border-slate-800',
          'flex flex-col transition-transform duration-300',
          'lg:translate-x-0',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="p-4 border-b border-slate-800">
          <Link href="/" className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center"
            >
              <span className="text-white font-bold text-lg">आ</span>
            </motion.div>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col"
              >
                <span className="text-white font-bold">Aadhaar Pulse</span>
                <span className="text-slate-500 text-xs">Simulator</span>
              </motion.div>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <ul className="space-y-1 px-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200',
                      'hover:bg-slate-800/50',
                      isActive && 'bg-cyan-500/10 border border-cyan-500/20'
                    )}
                  >
                    <Icon
                      className={cn(
                        'w-5 h-5 flex-shrink-0',
                        isActive ? 'text-cyan-400' : 'text-slate-400'
                      )}
                    />
                    {!isCollapsed && (
                      <span
                        className={cn(
                          'font-medium',
                          isActive ? 'text-cyan-400' : 'text-slate-300'
                        )}
                      >
                        {item.label}
                      </span>
                    )}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute right-0 w-1 h-8 bg-cyan-500 rounded-l-full"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Collapse Toggle (Desktop) */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:block p-4 border-t border-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <Menu className="w-5 h-5 mx-auto" />
        </button>
      </motion.aside>

      {/* Spacer for content */}
      <div
        className={cn(
          'hidden lg:block flex-shrink-0 transition-all duration-300',
          isCollapsed ? 'w-20' : 'w-60'
        )}
      />
    </>
  );
}
