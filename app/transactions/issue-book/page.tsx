'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { booksDatabase } from '@/app/lib/db';

function IssueBookForm() {
  const searchParams = useSearchParams();
  const urlBook = searchParams.get('book') || '';
  const urlAuthor = searchParams.get('author') || '';

  const [formData, setFormData] = useState({ bookName: urlBook, authorName: urlAuthor, issueDate: '', returnDate: '', remarks: '' });
  const [todayStr, setTodayStr] = useState('');
  const [error, setError] = useState('');

  const addDays = (dateStr: string, days: number) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
  };

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setTodayStr(today);
    setFormData(prev => ({ ...prev, issueDate: today, returnDate: addDays(today, 15) }));
  }, []);

  const handleBookNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const typed = e.target.value;
    const matched = booksDatabase.find(b => b.name.toLowerCase() === typed.toLowerCase().trim());
    setFormData(prev => ({ ...prev, bookName: typed, authorName: matched ? matched.author : '' }));
  };

  const handleIssueDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setFormData(prev => ({ ...prev, issueDate: newDate, returnDate: addDays(newDate, 15) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.bookName || !formData.issueDate || !formData.returnDate) {
      setError('Please fill all details, to make a valid selection of the feature.'); return;
    }
    if (!formData.authorName) {
      setError('Invalid Book Name. No such book exists in the database.'); return;
    }
    if (formData.issueDate < todayStr) {
      setError('Issue Date cannot be lesser than today.'); return;
    }
    if (formData.returnDate > addDays(formData.issueDate, 15)) {
      setError('Return Date cannot be greater than 15 days from Issue Date.'); return;
    }
    if (formData.returnDate < formData.issueDate) {
      setError('Return Date cannot be earlier than Issue Date.'); return;
    }
    setError('');
    alert(`Book "${formData.bookName}" by ${formData.authorName} issued till ${formData.returnDate}.`);
    setFormData({ bookName: '', authorName: '', issueDate: todayStr, returnDate: addDays(todayStr, 15), remarks: '' });
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 shadow border rounded mt-10">
      <h2 className="text-2xl font-bold text-blue-800 mb-6 border-b pb-2">Issue Book</h2>
      {error && <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 font-bold text-sm">{error}</div>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-bold mb-1">Name of Book</label>
          <input type="text" className={`w-full border p-2 rounded ${urlBook ? 'bg-gray-100 cursor-not-allowed' : ''}`} value={formData.bookName} onChange={handleBookNameChange} readOnly={!!urlBook} placeholder="Type book name" />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">Name of Author</label>
          <input type="text" className="w-full border p-2 rounded bg-gray-200 cursor-not-allowed" value={formData.authorName || 'Waiting for valid book name...'} readOnly />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">Issue Date</label>
          <input type="date" className="w-full border p-2 rounded" value={formData.issueDate} min={todayStr} onChange={handleIssueDateChange} />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">Return Date (Max 15 Days)</label>
          <input type="date" className="w-full border p-2 rounded" value={formData.returnDate} min={formData.issueDate} max={addDays(formData.issueDate, 15)} onChange={e => setFormData({...formData, returnDate: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">Remarks</label>
          <textarea className="w-full border p-2 rounded" rows={2} value={formData.remarks} onChange={e => setFormData({...formData, remarks: e.target.value})} />
        </div>
        <button type="submit" className="w-full bg-blue-700 text-white font-bold p-3 rounded">Issue Book</button>
      </form>
    </div>
  );
}

export default function IssueBookPage() {
  return (
    <Suspense fallback={<p className="text-center mt-10">Loading...</p>}>
      <IssueBookForm />
    </Suspense>
  );
}