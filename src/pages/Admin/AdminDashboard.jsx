import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function AdminDashboard() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6 grid grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">Users: 150</div>
          <div className="bg-white p-6 rounded-lg shadow">Posts: 320</div>
          <div className="bg-white p-6 rounded-lg shadow">Reports: 12</div>
        </div>
      </div>
    </div>
  );
}
