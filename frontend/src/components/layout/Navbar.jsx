import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="h-16 bg-surface border-b border-border flex items-center justify-between px-6 fixed top-0 w-full z-40">
      <div className="flex items-center gap-4">
        <span className="text-primary font-bold text-xl tracking-tight">RateStore</span>
      </div>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-sm text-text-secondary hidden sm:inline-block">
              {user.name} <span className="text-xs text-text-muted ml-1 uppercase">({user.role})</span>
            </span>
            <button onClick={logout} className="text-sm text-text-primary hover:text-primary transition-colors">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="text-sm text-primary hover:text-primary-hover transition-colors font-medium">
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
