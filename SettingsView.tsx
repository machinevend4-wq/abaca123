
import React, { useState } from 'react';
import { useTranslation } from '../i18n/i18nContext';
import { ChevronLeftIcon, BellIcon, GlobeAltIcon, StarIcon, ShareIcon, ChatBubbleLeftRightIcon, LockClosedIcon, DocumentTextIcon } from './Icons';

interface SettingsViewProps {
  onBack: () => void;
  onTermsClick: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ onBack, onTermsClick }) => {
  const { translate, language, setLanguage } = useTranslation();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'tl' : 'en');
  };

  const handleShareApp = async () => {
      if (navigator.share) {
          try {
              await navigator.share({
                  title: 'Abaca Fiber Scanner',
                  text: 'Check out this awesome app for scanning Abaca fiber grades!',
                  url: window.location.href,
              });
          } catch (error) {
              console.log('Error sharing:', error);
          }
      } else {
          alert('Sharing is not supported on this device.');
      }
  };

  const menuItems = [
    { 
      icon: <BellIcon className="w-6 h-6 text-gray-300" />, 
      label: translate('settings.notifications'),
      action: () => setNotificationsEnabled(!notificationsEnabled),
      rightElement: (
        <div className={`w-11 h-6 bg-gray-700 rounded-full peer peer-focus:ring-4 peer-focus:ring-green-800 ${notificationsEnabled ? 'bg-green-600' : ''}`}>
             <div className={`bg-white border-gray-600 border rounded-full h-5 w-5 transition-all transform duration-200 mt-0.5 ml-0.5 ${notificationsEnabled ? 'translate-x-5 border-white' : ''}`}></div>
        </div>
      )
    },
    { 
      icon: <GlobeAltIcon className="w-6 h-6 text-gray-300" />, 
      label: translate('settings.changeLanguage'),
      action: toggleLanguage,
      rightElement: <span className="text-gray-400 font-semibold text-sm uppercase">{language}</span>
    },
    { 
      icon: <StarIcon className="w-6 h-6 text-gray-300" />, 
      label: translate('settings.rateApp'),
      action: () => alert('Rate App feature coming soon!'),
    },
    { 
      icon: <ShareIcon className="w-6 h-6 text-gray-300" />, 
      label: translate('settings.shareApp'),
      action: handleShareApp,
    },
    { 
      icon: <ChatBubbleLeftRightIcon className="w-6 h-6 text-gray-300" />, 
      label: translate('settings.giveFeedback'),
      action: () => window.location.href = "mailto:support@abacascanner.com",
    },
    { 
      icon: <LockClosedIcon className="w-6 h-6 text-gray-300" />, 
      label: translate('settings.privacyPolicy'),
      action: onTermsClick, // Reusing terms modal for now as it contains privacy info
    },
    { 
      icon: <DocumentTextIcon className="w-6 h-6 text-gray-300" />, 
      label: translate('settings.termsConditions'),
      action: onTermsClick,
    },
  ];

  return (
    <div className="w-full h-full bg-black text-white flex flex-col font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-gray-900 z-20 w-full px-4 border-b border-gray-800 shadow-sm">
        <div className="flex items-center justify-between w-full h-16">
            <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors" aria-label={translate('common.back')}>
                <ChevronLeftIcon className="w-7 h-7" />
            </button>
            <h2 className="text-xl font-bold text-white absolute left-1/2 transform -translate-x-1/2">
                {translate('settings.title')}
            </h2>
            <div className="w-7"></div> {/* Spacer for alignment */}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20 pb-10 px-2 overflow-y-auto custom-scrollbar">
        
        {/* Premium Banner */}
        <div className="relative w-full rounded-xl overflow-hidden bg-gradient-to-r from-green-600 to-green-800 shadow-lg mb-4 min-h-[100px] flex items-center p-0">
             <div className="relative z-10 flex flex-col justify-center py-4 pl-5 pr-2 flex-1 min-w-0 text-white">
                <h3 className="text-xl font-bold mb-1 flex items-center gap-2">
                   {translate('settings.premiumTitle')}
                </h3>
                <p className="text-sm opacity-90 leading-snug">{translate('settings.premiumDesc')}</p>
            </div>
            
            {/* Decoration similar to home view but with trophy icon */}
            <div className="relative w-24 h-full flex items-center justify-center mr-4 z-10">
                 <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm">
                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-yellow-300">
                     <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                   </svg>
                </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl pointer-events-none"></div>
        </div>

        {/* Settings List */}
        <div className="space-y-3">
            {menuItems.map((item, index) => (
                <button 
                    key={index} 
                    onClick={item.action}
                    className="w-full flex items-center justify-between p-4 bg-gray-800 rounded-xl border border-gray-700 active:bg-gray-700 transition-colors shadow-sm"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-2 bg-gray-700 rounded-xl">
                            {item.icon}
                        </div>
                        <span className="text-gray-200 font-semibold text-base">{item.label}</span>
                    </div>
                    {item.rightElement || <ChevronLeftIcon className="w-5 h-5 text-gray-500 rotate-180" />}
                </button>
            ))}
        </div>

        <div className="mt-8 text-center">
            <p className="text-gray-500 text-xs">Version 1.0.0</p>
        </div>

      </main>
    </div>
  );
};

export default SettingsView;
