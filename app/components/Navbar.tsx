'use client';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [role, setRole] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const currentRole = localStorage.getItem('userRole');
    setRole(currentRole);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    setRole(null);
    router.push('/login');
  };

  if (!isMounted || !role) return null;

  return (
    <nav className="bg-gray-900 text-white p-4 shadow-md flex justify-between items-center px-10 font-semibold">
      <span className="text-lg">Library Management System</span>
      <div className="flex gap-6 items-center">
        <Link href={role === 'Admin' ? '/admin' : '/user'} className="hover:text-gray-300">Home</Link>
        
        {role === 'Admin' && (
          <Link href="/maintenance" className="hover:text-gray-300">Maintenance</Link>
        )}
        
        <Link href="/reports" className="hover:text-gray-300">Reports</Link>
        <Link href="/transactions" className="hover:text-gray-300">Transactions</Link>
        
        <button onClick={handleLogout} className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 text-sm ml-4">
          Logout ({role})
        </button>
      </div>
    </nav>
  );
}