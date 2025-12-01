import { Play, Github, FileText, ExternalLink, Monitor } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import backgroundGraphic from 'figma:asset/160457738eb60b99f8084f4ea1c06a7a5c8b651c.png';
import unityLogo from 'figma:asset/46e832da7b9f413545babf2a15b9a9bb324f0d59.png';

export function ConversionDemo() {
  const [videoError, setVideoError] = useState(false);
  const [showMobileAlert, setShowMobileAlert] = useState(false);
  
  const handleDemoClick = () => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth < 768;
    
    if (isMobile) {
      setShowMobileAlert(true);
    } else {
      window.open('https://dc1r5vh54v66w.cloudfront.net/', '_blank');
    }
  };

  return (
    <div id="developer-resources" className="relative py-12 md:py-24 overflow-hidden bg-white isolate">
      {/* Mobile Alert Dialog */}
      <Dialog.Root open={showMobileAlert} onOpenChange={setShowMobileAlert}>
        <Dialog.Portal>
          <Dialog.Overlay 
            style={{ 
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              backdropFilter: 'blur(4px)',
              zIndex: 9998,
            }}
          />
          <Dialog.Content 
            style={{ 
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              backgroundColor: 'white',
              borderRadius: '24px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              width: '90vw',
              maxWidth: '400px',
              zIndex: 9999,
              padding: '32px',
            }}
          >
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Monitor className="w-8 h-8 text-purple-600" />
              </div>
              <Dialog.Title className="text-xl font-bold text-gray-900 mb-3">
                PC Browser Required
              </Dialog.Title>
              <Dialog.Description className="text-gray-600 mb-6">
                This demo is playable only on PC browsers with keyboard and gamepad controls.
              </Dialog.Description>
              <Dialog.Close asChild>
                <button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl transition-all">
                  Got It
                </button>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Background Graphic - Edge to Edge */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <img 
          src={backgroundGraphic}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6 px-4">
            Unity to Web Conversion Demo
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto font-normal px-4">
            See how CodeWRX converts Unity games to high-performance web experiences in minutes
          </p>
        </div>

        {/* Demo Comparison Section */}
        <div className="flex justify-center mb-16 md:mb-24 max-w-6xl mx-auto">
          {/* Converted Game */}
          <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-pink-200 max-w-lg w-full">
            <div className="relative group cursor-pointer" onClick={handleDemoClick}>
              {/* Demo Preview */}
              <div className="relative h-48 md:h-64 overflow-hidden">
                <ImageWithFallback 
                  src="https://codewrx-images.s3.us-west-1.amazonaws.com/TanksCapture.JPG"
                  alt="Tanks Game Demo - Unity Converted to BabylonJS Web Game" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-black/50 flex items-center justify-center group-hover:from-black/40 group-hover:via-black/30 group-hover:to-black/40 transition-all duration-300">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 md:w-8 md:h-8 text-white fill-white ml-1" />
                  </div>
                </div>
                <div className="absolute top-3 right-3 bg-gradient-to-r from-green-400 to-green-500 text-white px-2 md:px-3 py-1 rounded-full shadow-md flex items-center gap-1 md:gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <span className="text-xs">Live Demo</span>
                </div>
              </div>
            </div>
            
            {/* Info Section */}
            <div className="p-5 md:p-6 space-y-3 md:space-y-4">
              <div className="space-y-1 flex items-center gap-2 md:gap-3">
                <h3 className="text-xl md:text-2xl font-bold text-purple-700">Tanks</h3>
                <img src={unityLogo} alt="Unity" className="h-5 md:h-6" />
              </div>
              <p className="text-sm md:text-base text-black leading-relaxed">
                Unity to web native BabylonJS conversion example
              </p>
              <button 
                onClick={handleDemoClick}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-5 md:px-6 py-2.5 md:py-3 rounded-full hover:shadow-xl transition-all transform hover:scale-105 text-sm md:text-base"
              >
                Play Now
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Developer Resources Section */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6 md:mb-8">
            <h3 className="text-2xl sm:text-3xl text-white mb-3 md:mb-4 px-4">Developer Resources</h3>
            <p className="text-base sm:text-lg text-white/90 px-4">Explore the source code and documentation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {/* Original Tanks Game */}
            <a
              href="https://github.com/tomerlieber/Unity-Game-The-Survivor-Tank"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 md:p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-blue-200 relative"
            >
              <div className="space-y-3 md:space-y-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-gray-600 to-gray-800 rounded-xl flex items-center justify-center mb-3 md:mb-4 shadow-md">
                  <Github className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-lg md:text-xl text-purple-700">Original Tanks Game</h3>
                <p className="text-sm md:text-base text-black leading-relaxed">
                  Unity project source code
                </p>
              </div>
              <ExternalLink className="absolute bottom-4 right-4 w-5 h-5 text-blue-600 opacity-70" />
            </a>

            {/* Converted Tanks Game */}
            <a
              href="https://github.com/codewrxai/TankGame/tree/nishan"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 md:p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-purple-300 relative"
            >
              <div className="space-y-3 md:space-y-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center mb-3 md:mb-4 shadow-md">
                  <Github className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-lg md:text-xl text-purple-700">Converted Tanks Game</h3>
                <p className="text-sm md:text-base text-black leading-relaxed">
                  BabylonJS converted version
                </p>
              </div>
              <div className="absolute top-3 right-3">
                <span className="bg-gradient-to-r from-purple-600 to-purple-700 text-white text-xs px-2 md:px-3 py-1 rounded-full shadow-md">
                  Featured
                </span>
              </div>
              <ExternalLink className="absolute bottom-4 right-4 w-5 h-5 text-purple-600 opacity-70" />
            </a>

            {/* Developer Documentation */}
            <a
              href="https://docs.google.com/document/d/1wNu3YRtbSPs5052EvCMQ9H0-2J8YS5FWqYnbdKWVvKE/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 md:p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-pink-200 relative"
            >
              <div className="space-y-3 md:space-y-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center mb-3 md:mb-4 shadow-md">
                  <FileText className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-lg md:text-xl text-purple-700">Developer Documentation</h3>
                <p className="text-sm md:text-base text-black leading-relaxed">
                  Tutorial and documentation
                </p>
              </div>
              <ExternalLink className="absolute bottom-4 right-4 w-5 h-5 text-pink-600 opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
