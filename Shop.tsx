export const Shop = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif font-bold mb-8">Shop All Products</h1>
      
      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-8">
        <select className="border border-gray-300 rounded-lg px-4 py-2">
          <option>All Categories</option>
          <option>Cleansers</option>
          <option>Serums</option>
          <option>Moisturizers</option>
          <option>Sunscreens</option>
        </select>
        
        <select className="border border-gray-300 rounded-lg px-4 py-2">
          <option>Sort by Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Newest</option>
          <option>Best Rating</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="w-full h-48 bg-gray-200 rounded-lg mb-4"></div>
            <h3 className="font-semibold mb-2">Product {i}</h3>
            <p className="text-gray-600 text-sm mb-2">Description of product {i}</p>
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-primary-600">${89 + i * 10}</span>
              <button className="bg-primary-600 text-white px-3 py-1 rounded-lg hover:bg-primary-700 transition-colors text-sm">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
