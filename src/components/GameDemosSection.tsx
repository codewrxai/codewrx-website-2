import { ExternalLink, Zap, Keyboard, Gamepad2, Cpu, Gauge, Box, Monitor } from 'lucide-react';
import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import backgroundGraphic from 'figma:asset/43fcae5fa0ffa57ee4dc6eaa0e85606e0bee9885.png';

export function GameDemosSection() {
  const [showMobileAlert, setShowMobileAlert] = useState(false);

  const games = [
    {
      title: 'Burnout',
      description: 'Experience "Burnout" - a high-performance 3D racing game demo running directly in your PC browser at 60+ fps. Built in Unity and exported to the web with CodeWRX AI Agent & Babylon Toolkit for lighting fast downloading and playing.',
      url: 'https://burnout.coinstash.games/',
      image: 'https://codewrx-images.s3.us-west-1.amazonaws.com/freepik__create-a-video-game-hero-image-of-a-white-mustang-__51891.png',
    },
    {
      title: 'Grip',
      description: 'Experience high fidelity graphics and gameplay in "Grip" running directly in your PC browser at 60+ fps without a launcher. The popular Steam game Grip: Combat Racing was rebuilt in Unreal Engine and exported to the web with the Babylon Toolkit.',
      url: 'https://unreal.coinstash.games/projects/grip/TestLevel3.html',
      image: 'https://codewrx-images.s3.us-west-1.amazonaws.com/freepik__img1-enahance-the-futuristic-combat-vehicle-in-thi__43476.png',
    },
  ];

  const handlePlayClick = (url: string) => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth < 768;
    
    if (isMobile) {
      setShowMobileAlert(true);
    } else {
      window.open(url, '_blank');
    }
  };

  return (
    <div id="demos" className="relative py-16 md:py-24 overflow-hidden bg-white">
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
      <div className="absolute inset-0 pointer-events-none">
        <img 
          src={backgroundGraphic}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 overflow-x-hidden">
        {/* Technology Advantages Header */}
        <div className="relative text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-6 md:mb-8 max-w-5xl mx-auto px-4">
            Web Native BabylonJS Produces Results That Leave WebAssembly Far Behind
          </h2>
        </div>

        {/* Game Demo Cards */}
        <div className="relative grid grid-cols-1 gap-6 md:gap-8 mb-12 md:mb-16">
          {games.map((game, index) => (
            <div 
              key={index}
              className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-all duration-300"
            >
              <div className="grid md:grid-cols-2 gap-0">
                {/* Game Image */}
                <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 h-64 md:h-auto">
                  <img 
                    src={game.image}
                    alt={game.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full flex items-center gap-2 shadow-lg text-xs md:text-sm font-semibold">
                      <Zap className="w-3 h-3 md:w-4 md:h-4" />
                      60+ FPS
                    </div>
                  </div>
                </div>

                {/* Game Info */}
                <div className="p-6 md:p-10 flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-purple-700 mb-3 md:mb-4">
                    {game.title}
                  </h3>
                  <p className="text-sm md:text-base font-normal text-gray-700 leading-relaxed mb-4 md:mb-6">
                    {game.description}
                  </p>
                  <button
                    onClick={() => handlePlayClick(game.url)}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-full hover:shadow-xl transition-all transform hover:scale-105 self-start text-sm md:text-base font-semibold mb-4 md:mb-6"
                  >
                    Play Now
                    <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                  
                  {/* PC Controls - Only for Burnout */}
                  {game.title === 'Burnout' && (
                    <div className="space-y-3 bg-purple-50 rounded-xl p-4 sm:p-5 border border-purple-200">
                      <h4 className="font-semibold text-purple-900 mb-3 text-sm sm:text-base">PC Controls:</h4>
                      <div className="flex items-start gap-2 sm:gap-3">
                        <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-gray-700">
                          <span className="font-medium">Gamepad controller:</span> "A" to initiate Nitro Speed Boost
                        </p>
                      </div>
                      <div className="flex items-start gap-2 sm:gap-3">
                        <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-gray-700">
                          <span className="font-medium">Burnout Donuts:</span> Stick hard left or right with "B" and right trigger full throttle
                        </p>
                      </div>
                      <div className="flex items-start gap-2 sm:gap-3">
                        <Keyboard className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-gray-700">
                          <span className="font-medium">Keyboard controls:</span> WASD or arrows and spacebar for brakes
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {/* PC Controls - Only for Grip */}
                  {game.title === 'Grip' && (
                    <div className="space-y-3 bg-purple-50 rounded-xl p-4 sm:p-5 border border-purple-200">
                      <h4 className="font-semibold text-purple-900 mb-3 text-sm sm:text-base">PC Controls:</h4>
                      <div className="flex items-start gap-2 sm:gap-3">
                        <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-gray-700">
                          <span className="font-medium">Gamepad controller:</span> Standard
                        </p>
                      </div>
                      <div className="flex items-start gap-2 sm:gap-3">
                        <Keyboard className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-gray-700">
                          <span className="font-medium">Keyboard controls:</span> Arrows or WASD
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Technology Cards - Moved Below Games */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
              <Cpu className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-bold text-purple-700 mb-2">WebGL & WebGPU</h3>
            <p className="text-sm text-gray-700">
              High-fidelity 3D graphics directly in the browser
            </p>
          </div>
          
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gauge className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-bold text-purple-700 mb-2">Fast Frame Rates</h3>
            <p className="text-sm text-gray-700">
              Performance that rivals console and PC engines
            </p>
          </div>
          
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
              <Box className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-bold text-purple-700 mb-2">Havok Physics</h3>
            <p className="text-sm text-gray-700">
              Real-time physics simulation for realistic gameplay
            </p>
          </div>
        </div>
        
        <p className="text-base text-white/80 max-w-4xl mx-auto leading-relaxed text-center">
          Modern browser technologies like WebGL, WebGPU, and Havok Physics enable fast frame rates, high-fidelity 3D graphics, and real-time physics directly in the browser, allowing web-native games to achieve performance and visual quality previously limited to console and PC engines.
        </p>
      </div>
    </div>
  );
}
