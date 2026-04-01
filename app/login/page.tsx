'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'Admin' | 'User'>('User');
  const [error, setError] = useState('');

  useEffect(() => {
    const existingRole = localStorage.getItem('userRole');
    if (existingRole === 'Admin') router.push('/admin');
    if (existingRole === 'User') router.push('/user');
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userId.trim() || !password.trim()) {
      setError('Please fill all mandatory fields.');
      return;
    }

    localStorage.setItem('userRole', role);
    
    if (role === 'Admin') {
      router.push('/admin');
    } else {
      router.push('/user');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-8 border rounded shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">System Login</h2>
      
      {error && <p className="text-red-600 mb-4 text-sm text-center font-bold">{error}</p>}

      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <input 
          type="text" 
          placeholder="User ID" 
          className="border p-2 rounded"
          value={userId} 
          onChange={(e) => setUserId(e.target.value)}
        />
        
        <input 
          type="password" 
          placeholder="Password" 
          className="border p-2 rounded"
          value={password} 
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="bg-gray-50 p-3 border rounded mt-2">
          <label className="block text-sm font-bold mb-2">Select Login Role</label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="role" 
                value="User" 
                checked={role === 'User'}
                onChange={() => setRole('User')}
              />
              User
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="role" 
                value="Admin" 
                checked={role === 'Admin'}
                onChange={() => setRole('Admin')}
              />
              Admin
            </label>
          </div>
        </div>

        <button type="submit" className="w-full bg-blue-700 text-white font-bold p-3 mt-4 rounded">
          Login
        </button>
      </form>
    </div>
  );
}