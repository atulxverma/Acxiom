'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddBook() {
  const router = useRouter();
  const [type, setType] = useState('Book');
  const [formData, setFormData] = useState({
    name: '',
    dateOfProcurement: '',
    quantity: '1'
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.dateOfProcurement || !formData.quantity) {
      setError('All fields are mandatory. Please enter all details before confirming.');
      return;
    }
    setError('');
    alert(`${type} "${formData.name}" added successfully.`);
    setFormData({ name: '', dateOfProcurement: '', quantity: '1' });
    setType('Book');
  };

  const handleCancel = () => {
    setFormData({ name: '', dateOfProcurement: '', quantity: '1' });
    setType('Book');
    setError('');
    router.push('/maintenance');
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 shadow border rounded mt-10">
      <h2 className="text-2xl font-bold text-blue-800 mb-6">Add Book / Movie</h2>
      {error && <p className="mb-4 p-2 bg-red-50 text-red-700 border border-red-300 font-bold text-sm">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex gap-4 p-3 bg-gray-50 border rounded">
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="radio" checked={type === 'Book'} onChange={() => setType('Book')} /> Book
          </label>
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="radio" checked={type === 'Movie'} onChange={() => setType('Movie')} /> Movie
          </label>
        </div>

        <div>
          <label className="block text-sm font-bold mb-1">{type} Name</label>
          <input type="text" className="w-full border p-2 rounded" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>

        <div>
          <label className="block text-sm font-bold mb-1">Date of Procurement</label>
          <input type="date" className="w-full border p-2 rounded" value={formData.dateOfProcurement} onChange={e => setFormData({...formData, dateOfProcurement: e.target.value})} />
        </div>

        <div>
          <label className="block text-sm font-bold mb-1">Quantity / Copies</label>
          <input type="text" className="w-full border p-2 rounded" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} />
        </div>

        <div className="flex gap-4 mt-4">
          <button type="button" onClick={handleCancel} className="flex-1 bg-blue-600 text-white font-bold p-3 rounded">Cancel</button>
          <button type="submit" className="flex-1 bg-blue-600 text-white font-bold p-3 rounded">Confirm</button>
        </div>
      </form>
    </div>
  );
}