'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { booksDatabase } from '@/app/lib/db';

export default function CheckAvailability() {
  const router = useRouter();
  const [bookName, setBookName] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookName.trim() && !authorName.trim() && !category) {
      setError('Please fill in at least one search criteria to make a valid selection.');
      setShowResults(false); return;
    }
    setError('');
    setShowResults(true);
    setSelectedBookId(null);
  };

  const handleProceed = () => {
    if (!selectedBookId) return;
    const book = booksDatabase.find(b => b.id === selectedBookId);
    if (book) {
      router.push(`/transactions/issue-book?book=${encodeURIComponent(book.name)}&author=${encodeURIComponent(book.author)}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-blue-800 mb-6 border-b pb-2">Check Book Availability</h1>

      <div className="bg-white p-6 shadow border rounded">
        {error && <p className="text-red-600 mb-4 font-bold text-sm bg-red-50 p-3 border border-red-300 rounded">{error}</p>}
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-sm font-bold mb-1">Book Name</label>
            <input type="text" className="w-full border p-2 rounded" value={bookName} onChange={e => setBookName(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Author Name</label>
            <input type="text" className="w-full border p-2 rounded" value={authorName} onChange={e => setAuthorName(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Category</label>
            <select className="w-full border p-2 rounded bg-white" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="">-- Select --</option>
              <option value="Fiction">Fiction</option>
              <option value="History">History</option>
              <option value="Self-Help">Self Help</option>
              <option value="Poetry">Poetry</option>
              <option value="Comedy">Comedy</option>
            </select>
          </div>
          <div className="md:col-span-3"><button type="submit" className="w-full bg-blue-700 text-white font-bold p-3 rounded">Search</button></div>
        </form>
      </div>

      {showResults && (
        <div className="bg-white p-6 shadow border mt-4 rounded">
          <h2 className="text-xl font-bold mb-4 text-green-700">Search Results</h2>
          <table className="w-full border-collapse border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-3 text-left">Name</th>
                <th className="border p-3 text-left">Author</th>
                <th className="border p-3 text-left">Type</th>
                <th className="border p-3 text-center">Status</th>
                <th className="border p-3 text-center">Select</th>
              </tr>
            </thead>
            <tbody>
              {booksDatabase.map(book => (
                <tr key={book.id}>
                  <td className="border p-3">{book.name}</td>
                  <td className="border p-3">{book.author}</td>
                  <td className="border p-3">{book.type}</td>
                  <td className={`border p-3 text-center font-bold ${book.available ? 'text-green-600' : 'text-red-500'}`}>{book.available ? 'Available' : 'Issued'}</td>
                  <td className="border p-3 text-center">
                    <input type="radio" name="bookSelect" className="w-5 h-5" disabled={!book.available} checked={selectedBookId === book.id} onChange={() => setSelectedBookId(book.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 flex justify-end">
            <button className={`p-3 rounded font-bold text-white ${selectedBookId ? 'bg-green-600' : 'bg-gray-400 cursor-not-allowed'}`} disabled={!selectedBookId} onClick={handleProceed}>Proceed to Issue</button>
          </div>
        </div>
      )}
    </div>
  );
}