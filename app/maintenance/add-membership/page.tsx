'use client';
import { useState } from 'react';

export default function AddMembership() {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', contact: '', address: '' });
  const [duration, setDuration] = useState('6 months');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.contact || !formData.address) {
      setError('All fields are mandatory.'); return;
    }
    setError('');
    alert(`Membership created for ${duration}.`);
    setFormData({ firstName: '', lastName: '', contact: '', address: '' });
    setDuration('6 months');
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 shadow border rounded mt-10">
      <h2 className="text-2xl font-bold text-red-800 mb-6">Add Membership</h2>
      {error && <p className="mb-4 p-2 bg-red-50 text-red-700 border border-red-300 text-sm font-bold">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="text" placeholder="First Name" className="border p-2 rounded" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
        <input type="text" placeholder="Last Name" className="border p-2 rounded" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
        <input type="text" placeholder="Contact No" className="border p-2 rounded" value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})} />
        <textarea placeholder="Address" className="border p-2 rounded" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
        <div className="bg-gray-50 p-3 border rounded">
          <label className="font-bold text-sm block mb-2">Duration</label>
          <div className="flex gap-4">
            {['6 months', '1 year', '2 years'].map(opt => (
              <label key={opt} className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name="duration" value={opt} checked={duration === opt} onChange={e => setDuration(e.target.value)} /> {opt}
              </label>
            ))}
          </div>
        </div>
        <button type="submit" className="bg-red-700 text-white font-bold p-3 rounded">Add Member</button>
      </form>
    </div>
  );
}