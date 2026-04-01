'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { booksDatabase } from '@/app/lib/db';

export default function ReturnBookPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ bookName: '', authorName: '', serialNo: '', issueDate: '', returnDate: '' });
  const [error, setError] = useState('');

  const addDays = (date: Date, days: number) => {
    const r = new Date(date);
    r.setDate(r.getDate() + days);
    return r.toISOString().split('T')[0];
  };

  const handleBookNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const typed = e.target.value;
    const matched = booksDatabase.find(b => b.name.toLowerCase() === typed.toLowerCase().trim());

    if (matched) {
      const issueDate = new Date();
      issueDate.setDate(issueDate.getDate() - 10);
      const issueDateStr = issueDate.toISOString().split('T')[0];
      const returnDateStr = addDays(issueDate, 15);
      setFormData({ ...formData, bookName: typed, authorName: matched.author, issueDate: issueDateStr, returnDate: returnDateStr });
    } else {
      setFormData({ ...formData, bookName: typed, authorName: '', issueDate: '', returnDate: '' });
    }
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.bookName || !formData.serialNo || !formData.issueDate || !formData.returnDate) {
      setError('Please fill all mandatory details, to make a valid selection of the feature.'); return;
    }
    if (!formData.authorName) {
      setError('Book not found in database.'); return;
    }

    const issueDateObj = new Date(formData.issueDate);
    const returnDateObj = new Date(formData.returnDate);
    const maxReturn = new Date(issueDateObj);
    maxReturn.setDate(issueDateObj.getDate() + 15);

    let fine = 0;
    if (returnDateObj > maxReturn) {
      const diff = Math.ceil(Math.abs(returnDateObj.getTime() - maxReturn.getTime()) / (1000 * 60 * 60 * 24));
      fine = diff * 10;
    }

    setError('');
    router.push(`/transactions/pay-fine?book=${encodeURIComponent(formData.bookName)}&fine=${fine}`);
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 shadow border rounded mt-10">
      <h2 className="text-2xl font-bold text-blue-800 mb-6 border-b pb-2">Return Book</h2>
      {error && <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 font-bold text-sm">{error}</div>}
      <form onSubmit={handleConfirm} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-bold mb-1">Name of Book</label>
          <input type="text" className="w-full border p-2 rounded" value={formData.bookName} onChange={handleBookNameChange} placeholder="Type book name" />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">Author Name</label>
          <input type="text" className="w-full border p-2 rounded bg-gray-200 cursor-not-allowed" value={formData.authorName || ''} readOnly />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">Serial No</label>
          <input type="text" className="w-full border p-2 rounded" value={formData.serialNo} onChange={e => setFormData({...formData, serialNo: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">Issue Date</label>
          <input type="date" className="w-full border p-2 rounded bg-gray-200 cursor-not-allowed" value={formData.issueDate} readOnly />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">Return Date (Editable)</label>
          <input type="date" className="w-full border p-2 rounded" value={formData.returnDate} onChange={e => setFormData({...formData, returnDate: e.target.value})} />
        </div>
        <button type="submit" className="w-full bg-blue-700 text-white font-bold p-3 rounded">Confirm Return</button>
      </form>
    </div>
  );
}