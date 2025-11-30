import { Code2, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: 'Features', href: '#features' },
    { label: 'Demos', href: '#demos' },
    { label: 'Community', href: '#community' },
    { label: 'Tutorial', href: '/tutorial', isRoute: true },
    { label: 'Pricing', href: '#pricing' }
  ];

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 relative z-20 shadow-sm">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img 
              src="https://codewrx-images.s3.us-west-1.amazonaws.com/CDWRX-text-logoArtboard+1500.png" 
              alt="CodeWRX Logo" 
              className="h-8 sm:h-10 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              item.isRoute ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-sm text-gray-700 hover:text-purple-600 transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-gray-700 hover:text-purple-600 transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  {item.label}
                </a>
              )
            ))}
            <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all">
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-700 hover:text-purple-600 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 mt-2 mx-4 sm:mx-6 bg-white rounded-2xl p-6 space-y-4 shadow-2xl border border-gray-200 z-30">
            {menuItems.map((item) => (
              item.isRoute ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="block text-sm text-gray-700 hover:text-purple-600 transition-colors py-2"
                  style={{ fontWeight: 600 }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-sm text-gray-700 hover:text-purple-600 transition-colors py-2"
                  style={{ fontWeight: 600 }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              )
            ))}
            <button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all">
              Contact
            </button>
          </div>
        )}
      </nav>

      {/* Hero Video Section */}
      <div className="relative min-h-[400px] md:min-h-[600px] bg-gradient-to-b from-gray-900 to-gray-800 overflow-hidden">
        {/* Background Video Loop */}
        <video 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="https://codewrx-images.s3.us-west-1.amazonaws.com/2024-05-29+08-29-42_1_1.mp4" type="video/mp4" />
        </video>
        
        {/* Decorative Elements - Hidden on mobile for cleaner look */}
        <div className="hidden sm:block absolute top-20 left-10 w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
        <div className="hidden sm:block absolute top-40 right-20 w-3 h-3 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="hidden sm:block absolute bottom-32 left-1/4 w-2 h-2 bg-orange-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="hidden sm:block absolute top-1/3 right-1/3 w-2 h-2 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 py-12 md:py-20 flex flex-col items-center justify-center min-h-[400px] md:min-h-[600px]">
          <h1 className="text-white text-4xl sm:text-5xl md:text-7xl mb-4" style={{ fontWeight: 'bold' }}>
            Build or Convert Games for the Web
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl md:text-2xl">
            Accelerated by CodeWRX AI
          </p>
        </div>
      </div>
    </div>
  );
}