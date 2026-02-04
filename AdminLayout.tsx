import { Outlet } from 'react-router-dom';

export const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-md">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-primary-600">Admin Panel</h1>
          </div>
          <nav className="mt-6">
            <a href="/admin" className="block px-6 py-3 text-gray-700 hover:bg-gray-50">
              Dashboard
            </a>
            <a href="/admin/orders" className="block px-6 py-3 text-gray-700 hover:bg-gray-50">
              Orders
            </a>
            <a href="/admin/products" className="block px-6 py-3 text-gray-700 hover:bg-gray-50">
              Products
            </a>
            <a href="/admin/collections" className="block px-6 py-3 text-gray-700 hover:bg-gray-50">
              Collections
            </a>
            <a href="/admin/customers" className="block px-6 py-3 text-gray-700 hover:bg-gray-50">
              Customers
            </a>
            <a href="/admin/analytics" className="block px-6 py-3 text-gray-700 hover:bg-gray-50">
              Analytics
            </a>
            <a href="/admin/settings" className="block px-6 py-3 text-gray-700 hover:bg-gray-50">
              Settings
            </a>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <header className="bg-white shadow-sm">
            <div className="px-6 py-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Admin Dashboard</h2>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600">Admin User</span>
                  <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </header>
          
          <main className="p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
