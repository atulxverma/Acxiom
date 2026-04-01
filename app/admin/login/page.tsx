'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLogin() {
  const router = useRouter();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role === 'Admin') router.push('/admin');
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId.trim() || !password.trim()) {
      setError('All fields are mandatory.'); return;
    }

    const users = JSON.parse(localStorage.getItem('usersDB') || '[]');
    const matched = users.find((u: any) => u.userId === userId && u.password === password && u.role === 'Admin');

    if (matched) {
      localStorage.setItem('userRole', 'Admin');
      router.push('/admin');
    } else {
      setError('Invalid Admin credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full bg-white p-8 border rounded shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-red-700">Admin Login</h2>
        {error && <p className="text-red-600 mb-4 text-sm text-center font-bold">{error}</p>}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input type="text" placeholder="Admin ID" className="border p-2 rounded" value={userId} onChange={e => setUserId(e.target.value)} />
          <input type="password" placeholder="Password" className="border p-2 rounded" value={password} onChange={e => setPassword(e.target.value)} />
          <button type="submit" className="bg-red-700 text-white font-bold p-3 rounded">Login</button>
          <p className="text-center text-sm mt-2">New Admin? <Link href="/admin/signup" className="text-red-600 font-bold">Sign Up</Link></p>
          <p className="text-center text-sm"><Link href="/" className="text-gray-500">Back to Portal Selection</Link></p>
        </form>
      </div>
    </div>
  );
}