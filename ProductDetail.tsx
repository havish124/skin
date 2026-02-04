export const ProductDetail = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Images */}
        <div>
          <div className="w-full h-96 bg-gray-200 rounded-lg mb-4"></div>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-full h-20 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-serif font-bold mb-4">Luxurious Face Serum</h1>
          <div className="flex items-center mb-4">
            <div className="flex text-yellow-400">
              {'★'.repeat(4)}{'☆'.repeat(1)}
            </div>
            <span className="ml-2 text-gray-600">(4.5) 128 reviews</span>
          </div>
          
          <div className="text-3xl font-bold text-primary-600 mb-6">$89.00</div>
          
          <p className="text-gray-600 mb-6">
            A luxurious face serum formulated with premium ingredients to nourish and revitalize your skin. 
            This powerful blend of antioxidants and hydrating agents works to reduce fine lines and improve skin texture.
          </p>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">Key Benefits:</h3>
            <ul className="list-disc list-inside text-gray-600">
              <li>Reduces fine lines and wrinkles</li>
              <li>Improves skin texture and tone</li>
              <li>Provides deep hydration</li>
              <li>Protects against environmental damage</li>
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">Key Ingredients:</h3>
            <div className="flex flex-wrap gap-2">
              {['Hyaluronic Acid', 'Vitamin C', 'Retinol', 'Peptides'].map((ingredient) => (
                <span key={ingredient} className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  {ingredient}
                </span>
              ))}
            </div>
          </div>

          <div className="flex space-x-4">
            <button className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors">
              Add to Cart
            </button>
            <button className="border border-gray-300 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              ♡ Save
            </button>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-12">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            <button className="py-2 border-b-2 border-primary-600 text-primary-600">Description</button>
            <button className="py-2 text-gray-600 hover:text-gray-900">Ingredients</button>
            <button className="py-2 text-gray-600 hover:text-gray-900">How to Use</button>
            <button className="py-2 text-gray-600 hover:text-gray-900">Reviews</button>
          </nav>
        </div>
        
        <div className="py-8">
          <h3 className="text-xl font-semibold mb-4">Product Description</h3>
          <p className="text-gray-600">
            Our luxurious face serum is the culmination of years of research and development in skincare science. 
            Each ingredient is carefully selected for its proven efficacy and compatibility with all skin types.
          </p>
        </div>
      </div>
    </div>
  );
};
