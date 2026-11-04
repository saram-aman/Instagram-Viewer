import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="page-with-sidebar" style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Aurora background orbs */}
      <div className="aurora-orb aurora-orb-1" />
      <div className="aurora-orb aurora-orb-2" />
      <div className="aurora-orb aurora-orb-3" />

      {/* Sidebar nav (desktop) + mobile topbar */}
      <Navbar />

      {/* Main content area */}
      <motion.main
        className="main-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Mobile topbar spacer — topbar is sticky so we don't need margin, but add small offset for mobile only */}
        <div className="lg:hidden" style={{ height: 0 }} />
        {children}
      </motion.main>
    </div>
  );
};

export default Layout;
