import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Sidebar = ({ links }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <aside className="fixed left-0 top-0 h-full w-[240px] bg-surface border-r border-border flex flex-col pt-6 z-50">
      <div className="px-6 mb-8">
        <span className="text-primary font-bold text-2xl tracking-tight">RateStore</span>
      </div>
      
      <nav className="flex-1 px-3 space-y-1">
        {links.map((link) => {
          const isActive = location.pathname.startsWith(link.to);
          const activeClass = isActive 
            ? 'bg-primary/10 text-primary border-l-4 border-primary' 
            : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary border-l-4 border-transparent';
            
          return (
            <Link key={link.to} to={link.to} className={`flex items-center gap-3 px-3 py-2.5 rounded-r-lg font-medium transition-colors ${activeClass}`}>
              {link.icon}
              {link.label}
            </Link>
          );
        })}
      </nav>

      {user && (
        <div className="p-4 border-t border-border flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold uppercase">
              {user.name.charAt(0)}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-medium text-text-primary truncate">{user.name}</span>
              <span className="text-xs text-text-muted truncate">{user.role}</span>
            </div>
          </div>
          <button 
            onClick={logout} 
            className="w-full py-1.5 text-sm text-danger hover:bg-danger/10 transition-colors rounded-md border border-transparent hover:border-danger/20"
          >
            Logout
          </button>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
