import { TrendingUp, MessageSquare } from 'lucide-react';
import heroGraphic from 'figma:asset/6c67c3b5ee8cb78d85e63e3aacfd9c6d93bd419c.png';

export function GrowingCommunity() {
  return (
    <div id="community" className="py-12 md:py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        {/* Main Header */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-700 mb-4 md:mb-6">Join Over 1,400 Developers</h2>
          <p className="text-base sm:text-lg md:text-xl text-black max-w-2xl mx-auto font-normal px-4">
            Developers worldwide are already building amazing games with the Babylon Toolkit
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-center mb-8 md:mb-10">
          {/* Left Column - Hero Graphic */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Shadow/Float Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-300/40 to-purple-300/40 blur-3xl scale-110 -z-10"></div>
              <img 
                src={heroGraphic} 
                alt="Game development community illustration" 
                className="w-full max-w-sm md:max-w-md h-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Right Column - Stats & Community */}
          <div className="space-y-4 md:space-y-5">
            {/* Downloads Metric */}
            <div className="p-4 md:p-5 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl shadow-lg border-2 border-purple-300">
              <div className="space-y-1 text-center">
                <div className="flex items-center justify-center gap-2">
                  <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />
                  <div className="text-3xl md:text-4xl text-purple-700">
                    1,400+
                  </div>
                </div>
                <div className="text-sm text-black">Downloads</div>
              </div>
            </div>

            {/* Community Forum Section */}
            <div className="bg-white rounded-xl p-4 md:p-5 border-l-4 border-orange-500 shadow-md">
              <div className="flex flex-col items-center gap-3">
                <div className="flex-shrink-0">
                  <MessageSquare className="w-5 h-5 md:w-6 md:h-6 text-orange-500" />
                </div>
                <div className="flex-1 text-center">
                  <h3 className="font-bold text-gray-900 mb-1.5">Join the Community</h3>
                  <p className="text-xs text-gray-600 mb-3">
                    Get support and connect with the broader Babylon.js community. Our team actively participates in discussions about the Babylon Toolkit.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <a
                    href="https://forum.babylonjs.com/search?q=babylon%20toolkit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-orange-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-200 text-sm"
                  >
                    Visit Forum
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted By Section */}
        <div className="space-y-6 md:space-y-8">
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl text-purple-700">Trusted by industry leaders</h3>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
            <div className="flex items-center justify-center p-4 md:p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all border-2 border-pink-200">
              <div className="text-xl sm:text-2xl md:text-3xl text-purple-700">
                FOX
              </div>
            </div>
            <div className="flex items-center justify-center p-4 md:p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all border-2 border-blue-200">
              <div className="text-xl sm:text-2xl md:text-3xl text-purple-700">
                Verizon
              </div>
            </div>
            <div className="flex items-center justify-center p-4 md:p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all border-2 border-purple-200">
              <div className="text-xl sm:text-2xl md:text-3xl text-purple-700">
                St. Jude
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}