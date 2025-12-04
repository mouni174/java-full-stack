import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Brain, BarChart3, Users, Award, Briefcase, GitCompare } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', path: '/', icon: BarChart3 },
  { name: 'Employees', path: '/employees', icon: Users },
  { name: 'Skills', path: '/skills', icon: Award },
  { name: 'Job Roles', path: '/job-roles', icon: Briefcase },
  { name: 'Analysis', path: '/analysis', icon: GitCompare },
];

import AuthContext from '@/contexts/AuthContext';

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const auth = React.useContext(AuthContext);

  return (
    <nav className="gradient-primary shadow-smooth sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">SkillGap Analyzer</span>
          </Link>
          
          <div className="hidden md:flex space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "flex items-center space-x-2 px-4 py-2 rounded-lg transition-smooth",
                    isActive
                      ? "bg-white text-primary shadow-md"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>
          <div className="flex items-center space-x-3">
            {auth?.isAuthenticated ? (
              <>
                <span className="text-white/90">{auth.user?.name || 'You'}</span>
                <button
                  className="px-3 py-1 rounded bg-white text-primary"
                  onClick={() => {
                    auth.logout();
                    navigate('/login');
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-white/90 hover:text-white mr-2">Login</Link>
                <Link to="/signup" className="text-white/90 hover:text-white">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
