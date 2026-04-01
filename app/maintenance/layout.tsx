'use client';
import AuthGuard from '../components/AuthGuard';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function MaintenanceLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    router.push('/');
  };

  return (
    <AuthGuard allowedRoles={['Admin']}>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-red-800 text-white p-4 flex justify-between items-center px-10">
          <span className="text-lg font-bold">Maintenance Module</span>
          <div className="flex gap-4 items-center">
            <Link href="/admin" className="text-sm hover:text-gray-300">Home</Link>
            <Link href="/maintenance" className="text-sm hover:text-gray-300">Maintenance</Link>
            <Link href="/reports" className="text-sm hover:text-gray-300">Reports</Link>
            <Link href="/transactions" className="text-sm hover:text-gray-300">Transactions</Link>
            <button onClick={handleLogout} className="bg-red-900 px-4 py-2 rounded text-sm font-bold">Logout</button>
          </div>
        </nav>
        <div className="p-6">{children}</div>
      </div>
    </AuthGuard>
  );
}