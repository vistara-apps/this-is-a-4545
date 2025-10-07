import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Zap, BarChart3, Settings, User } from 'lucide-react'

const Header = () => {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path
  
  return (
    <header className="bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-xl font-semibold text-text">SmartForm</span>
          </Link>
          
          {location.pathname !== '/' && (
            <nav className="hidden md:flex space-x-8">
              <Link
                to="/dashboard"
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/dashboard') 
                    ? 'bg-primary text-white' 
                    : 'text-text-muted hover:text-text hover:bg-surface'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/builder"
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/builder') 
                    ? 'bg-primary text-white' 
                    : 'text-text-muted hover:text-text hover:bg-surface'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Form Builder</span>
              </Link>
              <Link
                to="/analytics"
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/analytics') 
                    ? 'bg-primary text-white' 
                    : 'text-text-muted hover:text-text hover:bg-surface'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Analytics</span>
              </Link>
            </nav>
          )}
          
          {location.pathname !== '/' && (
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg hover:bg-surface transition-colors">
                <User className="w-5 h-5 text-text-muted" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header