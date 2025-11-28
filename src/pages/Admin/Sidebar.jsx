import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
      <ul className="space-y-4">
        <li><Link to="/admin/dashboard">📊 Dashboard</Link></li>
        <li><Link to="/admin/users">👥 Manage Users</Link></li>
        <li><Link to="/admin/posts">📝 Manage Posts</Link></li>
      </ul>
    </div>
  );
}
