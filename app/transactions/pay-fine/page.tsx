'use client';
import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

function PayFineForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const bookName = searchParams.get('book') || 'Unknown';
  const fineAmount = parseInt(searchParams.get('fine') || '0');

  const [finePaid, setFinePaid] = useState(false);
  const [remarks, setRemarks] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fineAmount > 0 && !finePaid) {
      setError('Please select the paid fine check box to make a valid selection of the feature. And book will not be returned till then.');
      return;
    }
    setError('');
    alert(`Transaction Successful. Book "${bookName}" has been returned.`);
    const role = localStorage.getItem('userRole') || '';
    router.push(role === 'Admin' ? '/admin' : '/user');
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 shadow border rounded mt-10">
      <h2 className="text-2xl font-bold text-blue-800 mb-6 border-b pb-2">Fine Payment</h2>
      {error && <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 font-bold text-sm">{error}</div>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-bold mb-1">Book Name</label>
          <input type="text" className="w-full border p-2 rounded bg-gray-200 cursor-not-allowed" value={bookName} readOnly />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">Calculated Fine</label>
          <input type="text" className={`w-full border p-2 rounded font-bold cursor-not-allowed ${fineAmount > 0 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`} value={fineAmount === 0 ? 'No Fine' : `Rs. ${fineAmount}`} readOnly />
        </div>
        {fineAmount > 0 && (
          <div className="p-4 border border-yellow-400 bg-yellow-50 rounded flex items-start gap-3">
            <input type="checkbox" className="w-6 h-6 mt-1" checked={finePaid} onChange={e => setFinePaid(e.target.checked)} />
            <label className="font-bold text-yellow-900">I confirm the fine of Rs. {fineAmount} has been paid.</label>
          </div>
        )}
        <div>
          <label className="block text-sm font-bold mb-1">Remarks</label>
          <textarea className="w-full border p-2 rounded" rows={3} value={remarks} onChange={e => setRemarks(e.target.value)} />
        </div>
        <button type="submit" className="w-full bg-green-600 text-white font-bold p-3 rounded">Confirm Transaction</button>
      </form>
    </div>
  );
}

export default function PayFinePage() {
  return (
    <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
      <PayFineForm />
    </Suspense>
  );
}