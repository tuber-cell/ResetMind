import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { 
  Heart, 
  Calendar, 
  BookOpen, 
  Shield, 
  Target, 
  BookHeart,
  MessageSquareHeart,
  Menu,
  X,
  EyeOff
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isStealthMode, setIsStealthMode] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Heart },
    { path: '/tracker', label: 'Tracker', icon: Calendar },
    { path: '/journal', label: 'Journal', icon: BookOpen },
    { path: '/urge-rescue', label: 'Urge Rescue', icon: Shield },
    { path: '/habits', label: 'Habits', icon: Target },
    { path: '/learn', label: 'Learn', icon: BookHeart },
    { path: '/motivation', label: 'Motivation', icon: MessageSquareHeart },
  ];

  const toggleStealth = () => {
    setIsStealthMode(!isStealthMode);
    document.title = isStealthMode ? 'Reset Mind' : 'FocusPad';
  };

  return (
    <nav className="bg-card/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="h-6 w-6 text-healing" />
            <span className="font-semibold text-lg text-foreground">
              {isStealthMode ? 'FocusPad' : 'Reset Mind'}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive ? "healing" : "ghost"}
                    size="sm"
                    className="flex items-center space-x-2"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden lg:inline">{item.label}</span>
                  </Button>
                </Link>
              );
            })}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleStealth}
              className="ml-2"
              title="Stealth Mode"
            >
              <EyeOff className={cn("h-4 w-4", isStealthMode && "text-healing")} />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleStealth}
              title="Stealth Mode"
            >
              <EyeOff className={cn("h-4 w-4", isStealthMode && "text-healing")} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      isActive
                        ? "bg-healing text-white"
                        : "text-foreground hover:bg-gentle"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;