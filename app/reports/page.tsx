export default function ReportsPage() {
  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-green-800 mb-6 border-b pb-2">Reports Menu</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white shadow rounded border hover:bg-green-50">Active Issues</div>
        <div className="p-4 bg-white shadow rounded border hover:bg-green-50">Master List of Memberships</div>
        <div className="p-4 bg-white shadow rounded border hover:bg-green-50">Master List of Movies</div>
        <div className="p-4 bg-white shadow rounded border hover:bg-green-50">Master List of Books</div>
        <div className="p-4 bg-white shadow rounded border hover:bg-green-50">Overdue Returns</div>
        <div className="p-4 bg-white shadow rounded border hover:bg-green-50">Pending Issues Request</div>
      </div>
    </div>
  );
}