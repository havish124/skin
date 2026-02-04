export const Search = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold mb-4">Search Results</h1>
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search products..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2"
            defaultValue="serum"
          />
          <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors">
            Search
          </button>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-gray-600">Found 8 results for "serum"</p>
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="w-full h-48 bg-gray-200 rounded-lg mb-4"></div>
            <h3 className="font-semibold mb-2">Serum {i}</h3>
            <p className="text-gray-600 text-sm mb-2">Advanced serum for glowing skin</p>
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-primary-600">${79 + i * 5}</span>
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
