import Link from 'next/link';

const Sidebar = () => {
  return (
    <aside className="bg-gray-900 text-white w-64 min-h-screen flex flex-col">
      <div className="p-6 text-2xl font-bold">Admin Panel</div>
      <nav className="flex flex-col mt-4 space-y-2 px-4">
        <Link href="/dashboard" className="hover:bg-gray-700 rounded px-3 py-2">Dashboard</Link>
        <Link href="/categories" className="hover:bg-gray-700 rounded px-3 py-2">Categories</Link>
        <Link href="/products" className="hover:bg-gray-700 rounded px-3 py-2">Products</Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
