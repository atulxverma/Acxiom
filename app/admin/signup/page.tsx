'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminSignup() {
  const router = useRouter();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId.trim() || !password.trim()) {
      setError('All fields are mandatory.'); return;
    }

    const users = JSON.parse(localStorage.getItem('usersDB') || '[]');
    const exists = users.find((u: any) => u.userId === userId);
    if (exists) {
      setError('User ID already taken.'); return;
    }

    users.push({ userId, password, role: 'Admin' });
    localStorage.setItem('usersDB', JSON.stringify(users));
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full bg-white p-8 border rounded shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-red-700">Admin Sign Up</h2>
        {error && <p className="text-red-600 mb-4 text-sm text-center font-bold">{error}</p>}
        <form onSubmit={handleSignup} className="flex flex-col gap-4">
          <input type="text" placeholder="Create Admin ID" className="border p-2 rounded" value={userId} onChange={e => setUserId(e.target.value)} />
          <input type="password" placeholder="Create Password" className="border p-2 rounded" value={password} onChange={e => setPassword(e.target.value)} />
          <button type="submit" className="bg-red-700 text-white font-bold p-3 rounded">Sign Up as Admin</button>
          <p className="text-center text-sm mt-2">Already have an account? <Link href="/admin/login" className="text-red-600 font-bold">Login</Link></p>
        </form>
      </div>
    </div>
  );
}