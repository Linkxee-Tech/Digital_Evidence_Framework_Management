// src/components/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Folder, 
  Shield, 
  Link as LinkIcon, 
  FileText,
  Settings,
  LogOut,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ onClose }) => {
  const location = useLocation();
  const { user, logout } = useAuth();
  
  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/cases', icon: Folder, label: 'Cases' },
    { path: '/evidence', icon: Shield, label: 'Evidence' },
    { path: '/chain-of-custody', icon: LinkIcon, label: 'Chain of Custody' },
    { path: '/reports', icon: FileText, label: 'Reports' },
  ];

  const handleLinkClick = () => {
    // Close sidebar on mobile when a link is clicked
    if (onClose && window.innerWidth < 1024) {
      onClose();
    }
  };

  const handleLogout = () => {
    logout();
    if (onClose) onClose();
  };

  return (
    <div className="w-64 bg-white h-full flex flex-col shadow-lg relative">
      {/* Mobile close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-lg text-gray-600 hover:bg-gray-100 lg:hidden z-10"
        aria-label="Close menu"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Logo and title */}
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800">
          <span className="bg-gradient-to-b from-red-600 to-black bg-clip-text text-transparent">Digital</span> Evidence Framwork
        </h1>
        <p className="text-sm text-gray-600 mt-1">Digital Forensics Platform</p>
      </div>
      
      {/* Navigation menu */}
      <nav className="mt-6 flex-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={handleLinkClick}
              className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className="h-5 w-5 mr-3" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User info and logout */}
      <div className="border-t border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-b from-red-600 via-red to-black rounded-full flex items-center justify-center">
            <span className="text-white font-medium text-sm">
              {user?.name?.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user?.name}
            </p>
            <p className="text-xs text-gray-500 capitalize">
              {user?.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;