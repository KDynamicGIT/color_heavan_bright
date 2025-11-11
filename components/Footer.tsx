
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-950/50 border-t border-slate-700/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
          <div className="footer-left">
            <strong className="text-lg font-semibold bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text">COLOR HEAVEN</strong>
            <div className="mt-2 space-y-1 text-slate-400">
              <div>
                <a href="mailto:your-gmail@gmail.com" className="hover:text-cyan-400 transition-colors">
                  <i className="fa-regular fa-envelope mr-2"></i> your-gmail@gmail.com
                </a>
              </div>
              <div>
                <a href="tel:+911234567890" className="hover:text-cyan-400 transition-colors">
                  <i className="fa-solid fa-phone mr-2"></i> +91 12345 67890
                </a>
              </div>
            </div>
          </div>
          <div className="social-block">
            <div className="font-semibold text-slate-200 mb-2">Follow us</div>
            <div className="flex gap-4 justify-center">
              <a href="#" title="Instagram" aria-label="Instagram" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-pink-500 text-xl transition-transform hover:scale-125">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" title="LinkedIn" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 text-xl transition-transform hover:scale-125">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="#" title="Facebook" aria-label="Facebook" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-500 text-xl transition-transform hover:scale-125">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="text-center text-slate-500 text-sm mt-8 border-t border-slate-800 pt-6">
          © {new Date().getFullYear()} COLOR HEAVEN. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
