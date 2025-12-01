import { ExternalLink, Monitor } from 'lucide-react';
import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';

export function CTASection() {
  const [showMobileAlert, setShowMobileAlert] = useState(false);

  const handleDemoClick = () => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth < 768;
    
    if (isMobile) {
      setShowMobileAlert(true);
    } else {
      window.open('https://playground.babylonjs.com/index.html?webgpu&BabylonToolkit#XNLKWY', '_blank');
    }
  };

  return (
    <section className="relative py-12 md:py-20 px-4 sm:px-6 overflow-hidden bg-gradient-to-br from-purple-700 via-purple-600 to-indigo-700">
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

      {/* Floating Blur Orbs */}
      <div className="absolute top-10 left-20 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-20 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-purple-300/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 md:mb-6 px-4">
          Ready to Build Amazing Web Games?
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 md:mb-10 max-w-2xl mx-auto px-4">
          Start converting your Unity games to high-performance web experiences today—completely free!
        </p>
        
        {/* Demo Scene Card */}
        <div className="max-w-3xl mx-auto mb-8 md:mb-12">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
            <div className="relative">
              <img 
                src="https://codewrx-images.s3.us-west-1.amazonaws.com/ControllerCapture.JPG"
                alt="Unity Starter Asset Character Controller Playground"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            <div className="p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-purple-700 mb-3 md:mb-4">
                Unity Starter Asset: Character Controller Playground
              </h3>
              <button
                onClick={handleDemoClick}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-full hover:shadow-xl transition-all transform hover:scale-105 font-semibold text-sm md:text-base"
              >
                Try Demo Scene
                <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Visual Break with Hero Glow */}
        <div className="flex items-center justify-center mb-8 md:mb-12">
          <div className="relative h-1 w-48 md:w-64">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent blur-md"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300 to-transparent blur-lg opacity-60"></div>
          </div>
        </div>
        
        <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6 px-4">
          Powerful Features for Modern Web Game Development
        </h3>
        <p className="text-base sm:text-lg md:text-xl text-white/90 mb-8 md:mb-10 max-w-2xl mx-auto px-4">
          Everything you need to build and deploy amazing web games, powered by cutting-edge AI technology
        </p>
        
        {/* CTA Button with Subtle Glow */}
        <div className="relative inline-block group">
          {/* Subtle Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 rounded-full opacity-50 blur-xl group-hover:opacity-75 transition-opacity duration-300"></div>
          
          <a
            href="https://www.babylontoolkit.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-block bg-white text-purple-700 px-8 md:px-10 py-4 md:py-5 rounded-full text-lg md:text-xl font-bold hover:bg-purple-50 transition-all duration-300 hover:scale-105 shadow-2xl"
          >
            Get Started for Free
          </a>
        </div>
      </div>
    </section>
  );
}
