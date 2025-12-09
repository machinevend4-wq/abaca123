
import React from 'react';
import { HomeIcon, ChartBarIcon, CameraIcon } from './Icons';
import { useTranslation } from '../i18n/i18nContext';
import { View } from '../types';

interface BottomNavProps {
  onCameraClick: () => void;
  activeView: View;
  onNavigate: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ onCameraClick, activeView, onNavigate }) => {
  const { translate } = useTranslation();
  
  // Helper to check active state
  const isHomeActive = activeView === 'home';
  const isHistoryActive = activeView === 'history';

  return (
    <nav className="relative w-full h-24 bg-gray-800 flex justify-between items-center px-0 border-t border-gray-700">
      <button 
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center justify-center flex-1 h-full py-2 transition-colors ${isHomeActive ? 'text-green-400' : 'text-gray-400 hover:text-green-300'}`} 
        aria-label={translate('common.home')}
      >
        <HomeIcon className="w-7 h-7" />
        <span className="text-xs mt-1 font-medium">{translate('common.home')}</span>
      </button>

      {/* Invisible spacer/placeholder for the camera button */}
      <div className="w-20 h-full flex-shrink-0" />

      <button 
        onClick={() => onNavigate('history')}
        className={`flex flex-col items-center justify-center flex-1 h-full py-2 transition-colors ${isHistoryActive ? 'text-green-400' : 'text-gray-400 hover:text-green-300'}`} 
        aria-label={translate('common.history')}
      >
        <ChartBarIcon className="w-7 h-7" />
        <span className="text-xs mt-1 font-medium">{translate('common.history')}</span>
      </button>

      {/* Actual Camera Button */}
      <div className="absolute left-1/2 top-[44%] transform -translate-x-1/2 -translate-y-1/2">
        <button
          onClick={onCameraClick}
          className="flex items-center justify-center bg-green-500 rounded-full p-4 shadow-lg shadow-green-500/30 border-4 border-gray-800 hover:bg-green-400 transition-transform transform hover:scale-105 focus:outline-none"
          aria-label={translate('common.scan')}
        >
          <CameraIcon className="w-10 h-10 text-white" />
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
