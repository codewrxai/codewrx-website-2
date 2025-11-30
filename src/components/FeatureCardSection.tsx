import { Zap, Globe, Sparkles, Gamepad2, ChevronDown } from 'lucide-react';

export function FeatureCardSection() {
  return (
    <div id="features" className="py-8 md:py-12 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 max-w-3xl mx-auto">
          {/* Lightning Fast Card */}
          <div className="p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-orange-200">
            <div className="space-y-1.5">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mb-1.5 shadow-md">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-purple-700">Lightning Fast</h3>
              <p className="text-xs sm:text-sm font-normal text-black leading-relaxed">
                Build or port games 8.5x faster with AI-powered development tools
              </p>
            </div>
          </div>
          
          {/* Web-First Card */}
          <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-blue-200">
            <div className="space-y-1.5">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center mb-1.5 shadow-md">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-purple-700">Web-First</h3>
              <p className="text-xs sm:text-sm font-normal text-black leading-relaxed">
                Deploy directly to the web with optimized performance
              </p>
            </div>
          </div>
          
          {/* AI-Powered Card */}
          <div className="p-3 bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-pink-200">
            <div className="space-y-1.5">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-lg flex items-center justify-center mb-1.5 shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-purple-700">AI-Powered</h3>
              <p className="text-xs sm:text-sm font-normal text-black leading-relaxed">
                CODEWRX AI handles complex development tasks automatically
              </p>
            </div>
          </div>

          {/* Unity Integration Card - Featured */}
          <div className="p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-purple-300 relative">
            <div className="space-y-1.5">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center mb-1.5 shadow-md">
                <Gamepad2 className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-purple-700">Unity Integration</h3>
              <p className="text-xs sm:text-sm font-normal text-black leading-relaxed">
                Seamlessly integrates with Unity game engine for enhanced development workflow
              </p>
            </div>
            <div className="absolute top-2 right-2">
              <span className="bg-gradient-to-r from-purple-600 to-purple-700 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-md">
                Featured
              </span>
            </div>
          </div>
        </div>

        {/* Scroll Down Arrow */}
        <div className="flex justify-center mt-8 md:mt-12">
          <button
            onClick={() => {
              const demosSection = document.getElementById('demos');
              demosSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center gap-2 text-purple-600 hover:text-purple-700 transition-colors group"
            aria-label="Scroll to game demos"
          >
            <span className="text-sm font-semibold">See Our Game Demos</span>
            <ChevronDown className="w-8 h-8 animate-bounce" />
          </button>
        </div>
      </div>
    </div>
  );
}