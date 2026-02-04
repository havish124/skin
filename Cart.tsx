export const Cart = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="md:col-span-2">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-4">
              <div className="flex gap-4">
                <div className="w-24 h-24 bg-gray-200 rounded-lg"></div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Product {i}</h3>
                  <p className="text-gray-600 text-sm mb-2">Size: 30ml</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button className="border border-gray-300 px-2 py-1 rounded">-</button>
                      <span>1</span>
                      <button className="border border-gray-300 px-2 py-1 rounded">+</button>
                    </div>
                    <span className="font-semibold">${89 + i * 10}</span>
                  </div>
                </div>
                <button className="text-red-500 hover:text-red-700">Remove</button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>$188.00</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>$10.00</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>$15.04</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>$213.04</span>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Coupon code"
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              />
              <button className="w-full mt-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                Apply Coupon
              </button>
            </div>

            <button className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors">
              Proceed to Checkout
            </button>

            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                🎉 Add $12 more for free shipping!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
