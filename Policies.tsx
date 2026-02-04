import { useParams } from 'react-router-dom';

export const Policies = () => {
  const { type } = useParams();

  const renderContent = () => {
    switch (type) {
      case 'shipping':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-4">Shipping Policy</h2>
            <div className="prose max-w-none">
              <p className="mb-4">We offer fast and reliable shipping to get your skincare products to you quickly.</p>
              
              <h3 className="text-xl font-semibold mb-2">Shipping Options</h3>
              <ul className="list-disc pl-6 mb-4">
                <li>Standard Shipping: 5-7 business days - $10</li>
                <li>Express Shipping: 2-3 business days - $20</li>
                <li>Free Shipping on orders over $100</li>
              </ul>
              
              <h3 className="text-xl font-semibold mb-2">International Shipping</h3>
              <p className="mb-4">We ship to most countries worldwide. International shipping rates and delivery times vary by location.</p>
            </div>
          </div>
        );
      
      case 'returns':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-4">Returns & Exchanges</h2>
            <div className="prose max-w-none">
              <p className="mb-4">We want you to be completely satisfied with your purchase.</p>
              
              <h3 className="text-xl font-semibold mb-2">30-Day Return Policy</h3>
              <p className="mb-4">You can return any unused items within 30 days of purchase for a full refund.</p>
              
              <h3 className="text-xl font-semibold mb-2">How to Return</h3>
              <ol className="list-decimal pl-6 mb-4">
                <li>Contact our customer service team</li>
                <li>Receive a return authorization number</li>
                <li>Package the items securely</li>
                <li>Ship to our returns center</li>
              </ol>
            </div>
          </div>
        );
      
      case 'privacy':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-4">Privacy Policy</h2>
            <div className="prose max-w-none">
              <p className="mb-4">Your privacy is important to us. This policy explains how we collect, use, and protect your information.</p>
              
              <h3 className="text-xl font-semibold mb-2">Information We Collect</h3>
              <ul className="list-disc pl-6 mb-4">
                <li>Personal information (name, email, address)</li>
                <li>Payment information</li>
                <li>Skincare profile data</li>
                <li>Usage and browsing data</li>
              </ul>
              
              <h3 className="text-xl font-semibold mb-2">How We Use Your Information</h3>
              <p className="mb-4">We use your information to provide services, personalize your experience, and communicate with you.</p>
            </div>
          </div>
        );
      
      case 'terms':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-4">Terms of Service</h2>
            <div className="prose max-w-none">
              <p className="mb-4">These terms govern your use of our website and services.</p>
              
              <h3 className="text-xl font-semibold mb-2">Account Terms</h3>
              <p className="mb-4">You must be at least 18 years old to create an account and make purchases.</p>
              
              <h3 className="text-xl font-semibold mb-2">Product Information</h3>
              <p className="mb-4">We strive to provide accurate product descriptions, but we do not warrant that product descriptions are error-free.</p>
              
              <h3 className="text-xl font-semibold mb-2">Limitation of Liability</h3>
              <p className="mb-4">Our liability is limited to the purchase price of the product.</p>
            </div>
          </div>
        );
      
      default:
        return (
          <div>
            <h2 className="text-2xl font-bold mb-4">Policy Not Found</h2>
            <p>The requested policy page could not be found.</p>
          </div>
        );
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {renderContent()}
    </div>
  );
};
