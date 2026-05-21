import React from 'react';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7] text-[#2C1F11] font-sans selection:bg-[#D4AF37] selection:text-white">
      <Header />
      <main className="flex-grow flex flex-col pt-24 pb-12 w-full overflow-hidden">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
