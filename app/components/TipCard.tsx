'use client';

import { Tip } from '@/lib/types';
import { getCategoryColor } from '@/lib/utils';
import { BookOpen, Star } from 'lucide-react';

interface TipCardProps {
  tip: Tip;
  isVisible: boolean;
}

export function TipCard({ tip, isVisible }: TipCardProps) {
  if (!isVisible) return null;

  return (
    <div className="tip-card max-w-2xl mx-auto">
      <div className="flex items-start space-x-4">
        <div 
          className="p-3 rounded-full flex-shrink-0"
          style={{ backgroundColor: getCategoryColor(tip.category) }}
        >
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-3">
            <span 
              className="px-3 py-1 rounded-full text-sm font-medium text-white"
              style={{ backgroundColor: getCategoryColor(tip.category) }}
            >
              {tip.category.charAt(0).toUpperCase() + tip.category.slice(1)}
            </span>
            {tip.isSponsored && (
              <div className="flex items-center space-x-1 text-accent">
                <Star className="w-4 h-4" />
                <span className="text-sm">Sponsored</span>
              </div>
            )}
          </div>
          
          <p className="text-text-primary text-lg leading-relaxed">
            {tip.content}
          </p>
          
          {tip.sponsoredBy && (
            <p className="text-text-secondary text-sm mt-3">
              Brought to you by {tip.sponsoredBy}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
