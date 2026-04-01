import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold mb-2">Library Management System</h1>
      <p className="text-gray-600 mb-12">Select your portal to continue</p>

      <div className="flex gap-8">
        <Link href="/admin/login" className="bg-white p-10 rounded-lg shadow-lg border-t-4 border-red-600 hover:shadow-xl transition text-center w-64">
          <h2 className="text-2xl font-bold text-red-700 mb-2">Admin Portal</h2>
          <p className="text-gray-500 text-sm">Maintenance, Reports, Transactions</p>
        </Link>

        <Link href="/user/login" className="bg-white p-10 rounded-lg shadow-lg border-t-4 border-blue-600 hover:shadow-xl transition text-center w-64">
          <h2 className="text-2xl font-bold text-blue-700 mb-2">User Portal</h2>
          <p className="text-gray-500 text-sm">Reports, Transactions</p>
        </Link>
      </div>
    </div>
  );
}