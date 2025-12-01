import { Github, Youtube, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ContactModal } from './ContactModal';
import { DiscordIcon } from './icons/DiscordIcon';

export function Footer() {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  return (
    <footer className="bg-white py-8 md:py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Logo and Title */}
        <div className="flex flex-col items-center mb-6 md:mb-8">
          <img 
            src="https://codewrx-images.s3.us-west-1.amazonaws.com/CDWRX-text-logoArtboard+1500.png" 
            alt="CodeWRX Logo" 
            className="h-10 md:h-12 w-auto mb-2 md:mb-3"
          />
          <span className="text-purple-700 text-base md:text-lg">CodeWRX x Babylon Toolkit</span>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-8">
          <a 
            href="https://discord.gg/gw6sXzsSBQ" 
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all shadow-md"
            aria-label="Discord"
          >
            <DiscordIcon className="w-5 h-5" />
          </a>
          <a 
            href="https://github.com/codewrxai" 
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all shadow-md"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a 
            href="https://www.youtube.com/@CodeWRXAI/videos" 
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all shadow-md"
            aria-label="YouTube"
          >
            <Youtube className="w-5 h-5" />
          </a>
          <button
            onClick={() => setContactModalOpen(true)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all shadow-md cursor-pointer"
            aria-label="Contact Us"
            type="button"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>

        {/* Links */}
        <div className="flex items-center justify-center gap-4 md:gap-6 mb-4 md:mb-6 text-sm flex-wrap">
          <Link 
            to="/privacy-policy" 
            className="text-gray-700 hover:text-purple-600 transition-colors"
          >
            Privacy Policy
          </Link>
          <span className="text-gray-400">|</span>
          <Link 
            to="/terms-of-service" 
            className="text-gray-700 hover:text-purple-600 transition-colors"
          >
            Terms of Service
          </Link>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-700 text-sm space-y-1">
          <p>Copyright 2025 CODEWRX, CO. All Rights Reserved.</p>
          <p className="text-xs text-gray-600">Incorporated US, Delaware</p>
        </div>
      </div>

      {/* Contact Modal */}
      <ContactModal open={contactModalOpen} onOpenChange={setContactModalOpen} />
    </footer>
  );
}
