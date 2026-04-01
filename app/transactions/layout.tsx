'use client';
import AuthGuard from '../components/AuthGuard';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function TransactionsLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [role, setRole] = useState('');

  useEffect(() => {
    setRole(localStorage.getItem('userRole') || '');
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    router.push('/');
  };

  const homeLink = role === 'Admin' ? '/admin' : '/user';
  const navColor = role === 'Admin' ? 'bg-red-800' : 'bg-blue-800';

  return (
    <AuthGuard allowedRoles={['Admin', 'User']}>
      <div className="min-h-screen bg-gray-100">
        <nav className={`${navColor} text-white p-4 flex justify-between items-center px-10`}>
          <span className="text-lg font-bold">Transactions Module</span>
          <div className="flex gap-4 items-center">
            <Link href={homeLink} className="text-sm hover:text-gray-300">Home</Link>
            {role === 'Admin' && <Link href="/maintenance" className="text-sm hover:text-gray-300">Maintenance</Link>}
            <Link href="/reports" className="text-sm hover:text-gray-300">Reports</Link>
            <Link href="/transactions" className="text-sm hover:text-gray-300">Transactions</Link>
            <button onClick={handleLogout} className="bg-black bg-opacity-20 px-4 py-2 rounded text-sm font-bold">Logout</button>
          </div>
        </nav>
        <div className="p-6">{children}</div>
      </div>
    </AuthGuard>
  );
}