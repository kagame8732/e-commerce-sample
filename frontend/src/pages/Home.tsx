import { Link } from "react-router-dom";
import { ArrowRight, Smartphone, Laptop, Headphones } from "lucide-react";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Latest Electronics
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Discover the newest gadgets and technology at unbeatable prices
            </p>
            <Link
              to="/products"
              className="inline-flex items-center bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Shop Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link
              to="/products?category=smartphones"
              className="group card p-8 text-center hover:shadow-lg transition-shadow"
            >
              <Smartphone className="w-16 h-16 mx-auto mb-4 text-primary-600 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2">Smartphones</h3>
              <p className="text-gray-600">
                Latest mobile phones and accessories
              </p>
            </Link>
            <Link
              to="/products?category=laptops"
              className="group card p-8 text-center hover:shadow-lg transition-shadow"
            >
              <Laptop className="w-16 h-16 mx-auto mb-4 text-primary-600 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2">Laptops</h3>
              <p className="text-gray-600">
                Powerful laptops for work and gaming
              </p>
            </Link>
            <Link
              to="/products?category=headphones"
              className="group card p-8 text-center hover:shadow-lg transition-shadow"
            >
              <Headphones className="w-16 h-16 mx-auto mb-4 text-primary-600 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2">Audio</h3>
              <p className="text-gray-600">
                Headphones, speakers, and audio gear
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600">
                Free shipping on orders over 50,000 RWF
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔄</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Returns</h3>
              <p className="text-gray-600">30-day return policy</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💳</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-600">Safe and secure checkout</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
