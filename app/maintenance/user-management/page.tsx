'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UserManagementPage() {
  const router = useRouter();
  const [userType, setUserType] = useState<'New' | 'Existing'>('New');
  const [formData, setFormData] = useState({
    name: '',
    isActive: true,
    isAdmin: false
  });
  const [error, setError] = useState('');

  const handleTypeChange = (type: 'New' | 'Existing') => {
    setUserType(type);
    setError('');
    setFormData({ name: '', isActive: true, isAdmin: false });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError('Name is mandatory.');
      return;
    }
    setError('');
    const role = formData.isAdmin ? 'Admin' : 'User';
    const status = formData.isActive ? 'Active' : 'Inactive';
    alert(`${userType} User "${formData.name}" saved. Role: ${role}, Status: ${status}`);
    setFormData({ name: '', isActive: true, isAdmin: false });
    setUserType('New');
  };

  const handleCancel = () => {
    setFormData({ name: '', isActive: true, isAdmin: false });
    setUserType('New');
    setError('');
    router.push('/maintenance');
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 shadow border rounded mt-10">
      <h2 className="text-2xl font-bold text-green-800 mb-6">User Management</h2>
      {error && <p className="mb-4 p-2 bg-red-50 text-red-700 border font-bold text-sm">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="bg-gray-50 p-3 border rounded">
          <div className="flex gap-6">
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="radio" checked={userType === 'New'} onChange={() => handleTypeChange('New')} /> New User
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="radio" checked={userType === 'Existing'} onChange={() => handleTypeChange('Existing')} /> Existing User
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold mb-1">Name</label>
          <input type="text" className="w-full border p-2 rounded" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>

        <div className="flex gap-6 p-3 bg-gray-50 border rounded">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="w-5 h-5" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} />
            <span className="font-bold text-sm">Active</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="w-5 h-5" checked={formData.isAdmin} onChange={e => setFormData({...formData, isAdmin: e.target.checked})} />
            <span className="font-bold text-sm">Admin</span>
          </label>
        </div>

        <div className="flex gap-4 mt-4">
          <button type="button" onClick={handleCancel} className="flex-1 bg-blue-600 text-white font-bold p-3 rounded">Cancel</button>
          <button type="submit" className="flex-1 bg-blue-600 text-white font-bold p-3 rounded">Confirm</button>
        </div>
      </form>
    </div>
  );
}