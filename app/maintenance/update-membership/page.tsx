'use client';
import { useState } from 'react';

export default function UpdateMembership() {
  const [membershipNo, setMembershipNo] = useState('');
  const [userData, setUserData] = useState({ name: '', contact: '' });
  const [action, setAction] = useState<'Extend' | 'Cancel'>('Extend');
  const [extension, setExtension] = useState('6 months');
  const [error, setError] = useState('');
  const [fetched, setFetched] = useState(false);

  const handleFetch = () => {
    if (!membershipNo.trim()) {
      setError('Membership Number is mandatory.'); setFetched(false); return;
    }
    setError('');
    setUserData({ name: 'Rahul Sharma', contact: '9876543210' });
    setFetched(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!membershipNo || !fetched) { setError('Please fetch membership details first.'); return; }
    setError('');
    const msg = action === 'Cancel' ? `Membership ${membershipNo} cancelled.` : `Membership ${membershipNo} extended for ${extension}.`;
    alert(msg);
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 shadow border rounded mt-10">
      <h2 className="text-2xl font-bold text-red-800 mb-6">Update Membership</h2>
      {error && <p className="mb-4 p-2 bg-red-50 text-red-700 border border-red-300 text-sm font-bold">{error}</p>}

      <div className="flex gap-2 mb-4">
        <input type="text" placeholder="Membership No" className="border p-2 rounded flex-1" value={membershipNo} onChange={e => setMembershipNo(e.target.value)} />
        <button type="button" onClick={handleFetch} className="bg-gray-800 text-white px-4 rounded font-bold">Fetch</button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="text" className="border p-2 rounded bg-gray-100 cursor-not-allowed" value={userData.name || ''} readOnly placeholder="Name" />
        <input type="text" className="border p-2 rounded bg-gray-100 cursor-not-allowed" value={userData.contact || ''} readOnly placeholder="Contact" />

        {fetched && (
          <div className="bg-red-50 p-4 border border-red-200 rounded">
            <label className="font-bold text-sm block mb-2">Action</label>
            <div className="flex gap-6 mb-4">
              <label className="flex items-center gap-1 cursor-pointer"><input type="radio" checked={action === 'Extend'} onChange={() => setAction('Extend')} /> Extend</label>
              <label className="flex items-center gap-1 cursor-pointer"><input type="radio" checked={action === 'Cancel'} onChange={() => setAction('Cancel')} /> Cancel</label>
            </div>
            {action === 'Extend' && (
              <div>
                <label className="font-bold text-sm block mb-2">Extension Period</label>
                <div className="flex gap-4">
                  {['6 months', '1 year', '2 years'].map(opt => (
                    <label key={opt} className="flex items-center gap-1 cursor-pointer"><input type="radio" name="ext" value={opt} checked={extension === opt} onChange={e => setExtension(e.target.value)} /> {opt}</label>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        <button type="submit" className="bg-red-700 text-white font-bold p-3 rounded">Confirm Update</button>
      </form>
    </div>
  );
}