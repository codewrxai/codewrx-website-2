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
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900 mb-4 md:mb-6">
            AI Powered Game Conversions
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Watch CodeWRX AI Agent convert a complete Unity game to high-performance web-playable BabylonJS code in under 5 minutes
          </p>
        </div>

        {/* Main Conversion Demo */}
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-center justify-center mb-12 md:mb-16">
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
              <h3 className="font-bold text-lg md:text-2xl text-purple-700">
                Converted Web-Playable Game
              </h3>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                Play the classic Unity Tanks tutorial game, now running fully in your browser with WebGL/WebGPU—no downloads, no launchers, just instant gaming.
              </p>
              
              {/* Feature Tags */}
              <div className="flex flex-wrap gap-2">
                <span className="bg-pink-100 border border-pink-200 text-pink-800 text-xs px-2 md:px-3 py-1 rounded-full">BabylonJS</span>
                <span className="bg-pink-100 border border-pink-200 text-pink-800 text-xs px-2 md:px-3 py-1 rounded-full">WebGL</span>
                <span className="bg-pink-100 border border-pink-200 text-pink-800 text-xs px-2 md:px-3 py-1 rounded-full">Web Native</span>
              </div>
            </div>
          </div>
        </div>

        {/* Video Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12 md:mb-16 max-w-4xl mx-auto border border-gray-200">
          <div className="p-6 md:p-8 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-pink-50">
            <h3 className="text-xl md:text-3xl font-bold text-purple-700 mb-2 md:mb-3">
              Watch the AI Conversion Process
            </h3>
            <p className="text-sm md:text-base text-gray-700">
              See CodeWRX AI Agent analyze Unity projects and generate optimized BabylonJS code in real-time
            </p>
          </div>

          {/* Video Player */}
          <div className="relative aspect-video bg-black">
            {!videoError ? (
              <video 
                className="w-full h-full"
                controls
                poster="https://codewrx-images.s3.us-west-1.amazonaws.com/TanksCapture.JPG"
                onError={() => setVideoError(true)}
              >
                <source src="https://codewrx-images.s3.us-west-1.amazonaws.com/Unity+Tanks+Tutorial+CodeWRX+AI+Agent+Conversion+Demo+Video.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <p className="text-gray-600">Video unavailable</p>
              </div>
            )}
          </div>
        </div>

        {/* Additional Resources */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 max-w-4xl mx-auto border border-gray-200">
          <h3 className="text-xl md:text-2xl font-bold text-purple-700 mb-4 md:mb-6 text-center">
            Resources & Documentation
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <a 
              href="https://github.com/BabylonJS/UnityExporter"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 md:gap-4 p-4 md:p-5 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover:shadow-md transition-all border border-purple-200"
            >
              <div className="bg-purple-600 rounded-lg p-2 md:p-2.5">
                <Github className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-purple-900 mb-1 text-sm md:text-base">
                  Unity Exporter
                </h4>
                <p className="text-xs md:text-sm text-gray-700">
                  View the open-source Unity to BabylonJS exporter on GitHub
                </p>
              </div>
            </a>

            <a 
              href="https://www.babylontoolkit.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 md:gap-4 p-4 md:p-5 bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl hover:shadow-md transition-all border border-pink-200"
            >
              <div className="bg-pink-600 rounded-lg p-2 md:p-2.5">
                <FileText className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-pink-900 mb-1 text-sm md:text-base">
                  Documentation
                </h4>
                <p className="text-xs md:text-sm text-gray-700">
                  Learn how to use the Babylon Toolkit for game development
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
