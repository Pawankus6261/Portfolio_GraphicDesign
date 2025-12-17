import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-8 border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 font-sans">
            © {currentYear} Pawan Kushwaha. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 font-sans">
            Designed with clarity and purpose.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;