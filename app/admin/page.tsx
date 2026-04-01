'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AuthGuard from '../components/AuthGuard';

export default function AdminHome() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    router.push('/');
  };

  return (
    <AuthGuard allowedRoles={['Admin']}>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-red-800 text-white p-4 flex justify-between items-center px-10">
          <span className="text-lg font-bold">Library Management - Admin</span>
          <button onClick={handleLogout} className="bg-red-900 px-4 py-2 rounded text-sm font-bold">Logout</button>
        </nav>

        <div className="max-w-5xl mx-auto mt-10 p-6">
          <h1 className="text-3xl font-bold text-center mb-2">Category of Books</h1>
          <p className="text-center text-gray-600 mb-10">Admin Dashboard</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/maintenance" className="bg-white p-8 rounded shadow border-t-4 border-red-500 text-center hover:shadow-lg transition">
              <h2 className="text-xl font-bold text-red-600 mb-2">Maintenance Menu</h2>
              <p className="text-gray-500 text-sm">Add/Update Memberships, Books, Users</p>
            </Link>

            <Link href="/reports" className="bg-white p-8 rounded shadow border-t-4 border-green-500 text-center hover:shadow-lg transition">
              <h2 className="text-xl font-bold text-green-600 mb-2">Reports Menu</h2>
              <p className="text-gray-500 text-sm">Active Issues, Master Lists, Overdue Returns</p>
            </Link>

            <Link href="/transactions" className="bg-white p-8 rounded shadow border-t-4 border-blue-500 text-center hover:shadow-lg transition">
              <h2 className="text-xl font-bold text-blue-600 mb-2">Transactions</h2>
              <p className="text-gray-500 text-sm">Check Availability, Issue, Return</p>
            </Link>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}