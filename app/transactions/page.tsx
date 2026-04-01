import Link from 'next/link';

export default function TransactionsMenu() {
  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-blue-800 mb-6 border-b pb-2">Transactions</h1>
      <div className="flex flex-col gap-4">
        <Link href="/transactions/check-availability" className="p-4 bg-white shadow rounded border hover:bg-blue-50 font-bold">Check Book Availability</Link>
        <Link href="/transactions/issue-book" className="p-4 bg-white shadow rounded border hover:bg-blue-50 font-bold">Issue a Book</Link>
        <Link href="/transactions/return-book" className="p-4 bg-white shadow rounded border hover:bg-blue-50 font-bold">Return a Book</Link>
      </div>
    </div>
  );
}