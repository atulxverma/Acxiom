'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { booksDatabase } from '@/app/lib/db';

export default function UpdateBook() {
  const router = useRouter();
  const [type, setType] = useState('Book');
  const [formData, setFormData] = useState({
    name: '',
    serialNo: '',
    status: 'Active',
    date: ''
  });
  const [error, setError] = useState('');

  const handleNameChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    const found = booksDatabase.find(b => b.name === selected);
    if (found) {
      setFormData({
        ...formData,
        name: found.name,
        serialNo: found.id,
        status: found.available ? 'Active' : 'Inactive'
      });
    } else {
      setFormData({ ...formData, name: selected, serialNo: '', status: 'Active' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.serialNo || !formData.date) {
      setError('All fields are mandatory. Please enter all details before confirming.');
      return;
    }
    setError('');
    alert(`${type} "${formData.name}" updated successfully.`);
  };

  const handleCancel = () => {
    setFormData({ name: '', serialNo: '', status: 'Active', date: '' });
    setType('Book');
    setError('');
    router.push('/maintenance');
  };

  const filteredItems = booksDatabase.filter(b => b.type === type);

  return (
    <div className="max-w-lg mx-auto bg-white p-8 shadow border rounded mt-10">
      <h2 className="text-2xl font-bold text-blue-800 mb-6">Update Book / Movie</h2>
      {error && <p className="mb-4 p-2 bg-red-50 text-red-700 border border-red-300 font-bold text-sm">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex gap-4 p-3 bg-gray-50 border rounded">
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="radio" checked={type === 'Book'} onChange={() => { setType('Book'); setFormData({ name: '', serialNo: '', status: 'Active', date: '' }); }} /> Book
          </label>
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="radio" checked={type === 'Movie'} onChange={() => { setType('Movie'); setFormData({ name: '', serialNo: '', status: 'Active', date: '' }); }} /> Movie
          </label>
        </div>

        <div>
          <label className="block text-sm font-bold mb-1">{type} Name</label>
          <select className="w-full border p-2 rounded bg-white" value={formData.name} onChange={handleNameChange}>
            <option value="">-- Select {type} --</option>
            {filteredItems.map(b => (
              <option key={b.id} value={b.name}>{b.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold mb-1">Serial No</label>
          <input type="text" className="w-full border p-2 rounded" value={formData.serialNo} onChange={e => setFormData({...formData, serialNo: e.target.value})} />
        </div>

        <div>
          <label className="block text-sm font-bold mb-1">Status</label>
          <select className="w-full border p-2 rounded bg-white" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold mb-1">Date</label>
          <input type="date" className="w-full border p-2 rounded" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
        </div>

        <div className="flex gap-4 mt-4">
          <button type="button" onClick={handleCancel} className="flex-1 bg-blue-600 text-white font-bold p-3 rounded">Cancel</button>
          <button type="submit" className="flex-1 bg-blue-600 text-white font-bold p-3 rounded">Confirm</button>
        </div>
      </form>
    </div>
  );
}