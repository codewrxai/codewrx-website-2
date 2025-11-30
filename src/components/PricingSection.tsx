import { Check } from 'lucide-react';

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-12 md:py-20 px-4 md:px-6 overflow-hidden bg-gradient-to-br from-orange-400 via-peach-400 to-pink-400">
      {/* Floating Blur Orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-yellow-400/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-3 md:mb-4 px-4">
            Babylon Toolkit powered by CodeWRX AI is 100% Free to Use
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 px-4">
            Our technology is completely free
          </p>
        </div>

        {/* Pricing Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-12 max-w-2xl mx-auto">
          {/* Price */}
          <div className="text-center mb-6 md:mb-8">
            <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-purple-700 mb-2">
              $0
            </div>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700">
              Setup, Development & Hosting
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center mt-1">
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
              <p className="text-base md:text-lg text-gray-800">
                Babylon Toolkit License Free
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center mt-1">
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
              <p className="text-base md:text-lg text-gray-800">
                CODEWRX AI Agent Free
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center mt-1">
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
              <p className="text-base md:text-lg text-gray-800">
                Unity Game Engine Integration Free
              </p>
            </div>
          </div>

          {/* Revenue Share Note */}
          <div className="pt-6 border-t-2 border-gray-200">
            <div className="bg-purple-100 rounded-2xl p-4 md:p-6 text-center">
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-purple-700">
                10% Revenue Share Over $100K
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}