import React from 'react';
import { Palette, TrendingUp, Users, Shield } from 'lucide-react';

interface CurriculumCardProps {
  title: string;
  subtitle: string;
  description: string;
  icon: 'palette' | 'trending-up' | 'users' | 'shield';
  delay: string;
  hasBorderRight?: boolean;
}

const icons = {
  'palette': Palette,
  'trending-up': TrendingUp,
  'users': Users,
  'shield': Shield
};

const CurriculumCard: React.FC<CurriculumCardProps> = ({ title, subtitle, description, icon, delay, hasBorderRight }) => {
  const Icon = icons[icon];
  
  return (
    <div className={`group p-8 md:p-12 bg-white transition-all duration-300 hover:bg-gray-50 ${hasBorderRight ? 'md:border-r border-gray-200' : ''} ${delay}`}>
      <div className="mb-8">
        <Icon className="w-8 h-8 text-gray-900 stroke-1 group-hover:text-red-900 transition-colors" />
      </div>
      
      <div className="space-y-4">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{subtitle}</span>
        <h3 className="text-2xl font-serif text-gray-900 group-hover:translate-x-2 transition-transform duration-300 tracking-wide">
          {title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed font-light text-justify">
          {description}
        </p>
      </div>
    </div>
  );
};

export default CurriculumCard;