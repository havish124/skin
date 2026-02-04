export const Account = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif font-bold mb-8">My Account</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <nav className="space-y-2">
              <a href="/account" className="block px-3 py-2 rounded-md bg-primary-50 text-primary-600">
                Dashboard
              </a>
              <a href="/account/orders" className="block px-3 py-2 rounded-md hover:bg-gray-50">
                Orders
              </a>
              <a href="/account/profile" className="block px-3 py-2 rounded-md hover:bg-gray-50">
                Profile
              </a>
              <a href="/account/skincare-profile" className="block px-3 py-2 rounded-md hover:bg-gray-50">
                Skincare Profile
              </a>
              <a href="/account/wishlist" className="block px-3 py-2 rounded-md hover:bg-gray-50">
                Wishlist
              </a>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-4">Welcome back, John!</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Recent Orders</h3>
                <p className="text-2xl font-bold text-primary-600">3</p>
                <p className="text-sm text-gray-600">Last 30 days</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Total Spent</h3>
                <p className="text-2xl font-bold text-primary-600">$567</p>
                <p className="text-sm text-gray-600">Lifetime</p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <div className="flex flex-wrap gap-3">
                <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                  Continue Shopping
                </button>
                <button className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                  Edit Profile
                </button>
                <button className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                  View Orders
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
