import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function ManagePosts() {
  const posts = [
    { id: 1, content: "Excited about new project!", author: "John" },
    { id: 2, content: "Looking for a frontend dev", author: "Jane" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6">
          <h2 className="text-xl font-bold mb-4">Manage Posts</h2>
          <ul className="space-y-4">
            {posts.map((post) => (
              <li key={post.id} className="bg-white p-4 shadow rounded flex justify-between items-center">
                <div>
                  <p className="font-semibold">{post.author}</p>
                  <p>{post.content}</p>
                </div>
                <button className="bg-red-500 text-white px-3 py-1 rounded">
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
