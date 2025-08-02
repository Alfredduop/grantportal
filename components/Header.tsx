import React from 'react';
import { Button } from './ui/button';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { config } from '../lib/config';

interface HeaderProps {
  showBackButton?: boolean;
  onBackClick?: () => void;
  isSubdomain?: boolean;
  homeUrl?: string;
}

export function Header({ showBackButton = false, onBackClick, isSubdomain = false, homeUrl = '/' }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Branding */}
          <div className="flex items-center gap-4">
            {showBackButton && onBackClick && (
              <Button variant="ghost" size="sm" onClick={onBackClick}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            <div>
              <a 
                href={homeUrl}
                target={isSubdomain ? "_blank" : "_self"}
                rel={isSubdomain ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 text-gray-900 hover:text-orange-600 transition-colors"
              >
                <div className="text-xl font-bold">{config.mainSite.name.replace(' Australia', '')}</div>
                {isSubdomain && <ExternalLink className="w-4 h-4 text-gray-400" />}
              </a>
              <div className="text-sm text-gray-500">
                {isSubdomain ? 'Application Centre' : 'Grant Portal'}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            {config.navigation.slice(0, 3).map((link) => (
              <a 
                key={link.name}
                href={link.href}
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-gray-600 hover:text-orange-600 transition-colors flex items-center gap-1"
              >
                {link.name}
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" asChild>
              <a 
                href={homeUrl}
                target={isSubdomain ? "_blank" : "_self"}
                rel={isSubdomain ? "noopener noreferrer" : undefined}
                className="flex items-center gap-1"
              >
                {isSubdomain && <ExternalLink className="w-4 h-4" />}
                {!isSubdomain && <span className="text-sm">Menu</span>}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}