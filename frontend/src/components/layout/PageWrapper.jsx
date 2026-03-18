import React from 'react';
import Navbar from './Navbar';

const PageWrapper = ({ children, hasSidebar = false, hideNavbar = false }) => {
  return (
    <div className={`min-h-screen bg-background ${!hideNavbar && !hasSidebar ? 'pt-16' : ''}`}>
      {!hideNavbar && !hasSidebar && <Navbar />}
      <div className={`${hasSidebar ? 'pl-[240px]' : ''}`}>
        <main className="max-w-7xl mx-auto p-6 animate-in fade-in duration-300">
          {children}
        </main>
      </div>
    </div>
  );
};

export default PageWrapper;
