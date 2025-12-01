import { ConversionDemo } from '../components/ConversionDemo';
import { Footer } from '../components/Footer';
import { Code2, Menu, X, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export function Tutorial() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/#features' },
    { label: 'Demos', href: '/#demos' },
    { label: 'Community', href: '/#community' },
    { label: 'Tutorial', href: '/tutorial' },
    { label: 'Pricing', href: '/#pricing' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="bg-purple-50 border-b border-purple-100 px-4 sm:px-6 py-3">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-purple-700 hover:text-purple-900 transition-colors font-semibold cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 relative z-20 shadow-sm">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img 
              src="https://codewrx-images.s3.us-west-1.amazonaws.com/CDWRX-text-logoArtboard+1500.png" 
              alt="CodeWRX Logo" 
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              item.href.startsWith('/#') ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-gray-700 hover:text-purple-600 transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`text-sm transition-colors ${
                    item.href === '/tutorial' 
                      ? 'text-purple-600' 
                      : 'text-gray-700 hover:text-purple-600'
                  }`}
                  style={{ fontWeight: 600 }}
                >
                  {item.label}
                </Link>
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
          <div className="md:hidden absolute top-full left-0 right-0 mt-2 mx-6 bg-white rounded-2xl p-6 space-y-4 shadow-2xl border border-gray-200">
            {menuItems.map((item) => (
              item.href.startsWith('/#') ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-sm text-gray-700 hover:text-purple-600 transition-colors py-2"
                  style={{ fontWeight: 600 }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`block text-sm transition-colors py-2 ${
                    item.href === '/tutorial' 
                      ? 'text-purple-600' 
                      : 'text-gray-700 hover:text-purple-600'
                  }`}
                  style={{ fontWeight: 600 }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )
            ))}
            <button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all">
              Contact
            </button>
          </div>
        )}
      </nav>

      {/* Tutorial Content */}
      <ConversionDemo />

      <Footer />
    </div>
  );
}
