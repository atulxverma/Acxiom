import Link from 'next/link';

export default function MaintenancePage() {
  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-red-800 mb-6 border-b pb-2">Maintenance Menu (Admin Only)</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-white shadow rounded border-t-4 border-red-500">
          <h2 className="text-xl font-bold mb-4">Membership Management</h2>
          <div className="flex flex-col gap-3">
            <Link href="/maintenance/add-membership" className="p-3 bg-gray-50 border hover:bg-red-50 rounded">Add Membership</Link>
            <Link href="/maintenance/update-membership" className="p-3 bg-gray-50 border hover:bg-red-50 rounded">Update Membership</Link>
          </div>
        </div>

        <div className="p-6 bg-white shadow rounded border-t-4 border-blue-500">
          <h2 className="text-xl font-bold mb-4">Books / Movies</h2>
          <div className="flex flex-col gap-3">
            <Link href="/maintenance/add-book" className="p-3 bg-gray-50 border hover:bg-blue-50 rounded">Add Book / Movie</Link>
            <Link href="/maintenance/update-book" className="p-3 bg-gray-50 border hover:bg-blue-50 rounded">Update Book / Movie</Link>
          </div>
        </div>

        <div className="p-6 bg-white shadow rounded border-t-4 border-green-500 md:col-span-2">
          <h2 className="text-xl font-bold mb-4">User Management</h2>
          <Link href="/maintenance/user-management" className="block p-3 bg-gray-50 border hover:bg-green-50 rounded text-center">Add / Update User</Link>
        </div>
      </div>
    </div>
  );
}