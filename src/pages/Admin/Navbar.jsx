export default function Navbar() {
  return (
    <div className="w-full bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Admin Dashboard</h1>
      <button className="bg-red-500 px-4 py-2 rounded">Logout</button>
    </div>
  );
}
