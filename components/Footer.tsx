import React from 'react';
import { ExternalLink } from 'lucide-react';
import { config } from '../lib/config';

interface FooterProps {
  isSubdomain?: boolean;
  homeUrl?: string;
}

export function Footer({ isSubdomain = false, homeUrl = '/' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <a 
                href={homeUrl}
                target={isSubdomain ? "_blank" : "_self"}
                rel={isSubdomain ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 text-gray-900 hover:text-orange-600 transition-colors"
              >
                <div className="text-lg font-bold">{config.mainSite.name}</div>
                {isSubdomain && <ExternalLink className="w-4 h-4 text-gray-400" />}
              </a>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              {isSubdomain 
                ? "Streamlined grant application portal with access to premium funding opportunities. Complete your application and explore our comprehensive grant database with expert support."
                : "Australia's leading grant application and funding opportunities platform. Helping organisations secure funding through expert guidance and comprehensive grant databases."
              }
            </p>
            <p className="text-xs text-gray-500">
              © {currentYear} {config.mainSite.name}. All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {config.footer.quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-orange-600 transition-colors flex items-center gap-1"
                  >
                    {link.name}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Support</h3>
            <ul className="space-y-2 text-sm">
              {config.footer.support.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-orange-600 transition-colors flex items-center gap-1"
                  >
                    {link.name}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}