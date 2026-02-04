export const Checkout = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif font-bold mb-8">Checkout</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="border border-gray-300 rounded-lg px-3 py-2" />
              <input type="text" placeholder="Last Name" className="border border-gray-300 rounded-lg px-3 py-2" />
              <input type="email" placeholder="Email" className="border border-gray-300 rounded-lg px-3 py-2" />
              <input type="tel" placeholder="Phone" className="border border-gray-300 rounded-lg px-3 py-2" />
              <input type="text" placeholder="Address" className="border border-gray-300 rounded-lg px-3 py-2 md:col-span-2" />
              <input type="text" placeholder="City" className="border border-gray-300 rounded-lg px-3 py-2" />
              <input type="text" placeholder="State" className="border border-gray-300 rounded-lg px-3 py-2" />
              <input type="text" placeholder="ZIP Code" className="border border-gray-300 rounded-lg px-3 py-2" />
              <input type="text" placeholder="Country" className="border border-gray-300 rounded-lg px-3 py-2" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
            <div className="space-y-3">
              <label className="flex items-center">
                <input type="radio" name="payment" className="mr-2" />
                <span>Credit Card</span>
              </label>
              <label className="flex items-center">
                <input type="radio" name="payment" className="mr-2" />
                <span>PayPal</span>
              </label>
            </div>
            
            <div className="mt-4 space-y-3">
              <input type="text" placeholder="Card Number" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="MM/YY" className="border border-gray-300 rounded-lg px-3 py-2" />
                <input type="text" placeholder="CVV" className="border border-gray-300 rounded-lg px-3 py-2" />
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            
            <div className="space-y-2 mb-4">
              {[1, 2].map((i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span>Product {i} x1</span>
                  <span>${89 + i * 10}</span>
                </div>
              ))}
              <div className="border-t pt-2 mt-2">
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
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>$213.04</span>
                </div>
              </div>
            </div>

            <button className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors">
              Place Order
            </button>

            <div className="mt-4 text-center text-sm text-gray-600">
              <p>🔒 Secure checkout powered by Stripe</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
