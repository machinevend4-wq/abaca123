
import React from 'react';
import { useTranslation } from '../i18n/i18nContext';
import { CloseIcon } from './Icons';

interface TermsAndConditionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TermsAndConditionsModal: React.FC<TermsAndConditionsModalProps> = ({ isOpen, onClose }) => {
  const { translate } = useTranslation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Container - Increased width */}
      <div className="relative bg-gray-900 border border-gray-700/50 rounded-3xl w-[90%] max-w-lg max-h-[75vh] flex flex-col shadow-2xl overflow-hidden transform transition-all scale-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800 bg-gray-900/95 backdrop-blur z-10 shrink-0">
          <h2 className="text-lg font-bold text-white tracking-wide">{translate('terms.title')}</h2>
          <button
            onClick={onClose}
            className="p-1 -mr-1 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition-all"
            aria-label={translate('common.close')}
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Content - Increased text size */}
        <div className="flex-1 overflow-y-auto px-6 py-5 custom-scrollbar">
          <div className="space-y-5 text-sm leading-relaxed text-gray-300">
             <p>{translate('terms.paragraph1')}</p>
             <p>{translate('terms.paragraph2')}</p>
             <p>{translate('terms.paragraph3')}</p>
             <p>{translate('terms.paragraph4')}</p>
             <p>{translate('terms.paragraph5')}</p>
             
             <div className="pt-3">
                <h3 className="text-base font-bold text-gray-200 mb-2">{translate('terms.dataPrivacyTitle')}</h3>
                <p>{translate('terms.dataPrivacyDesc')}</p>
             </div>

             <div className="pt-3">
                <h3 className="text-base font-bold text-gray-200 mb-2">{translate('terms.disclaimerTitle')}</h3>
                <p>{translate('terms.disclaimerDesc')}</p>
             </div>
             
             <p className="italic opacity-70 pt-4 border-t border-gray-800 mt-6 text-xs">{translate('terms.updates')}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-800 bg-gray-900 z-10 shrink-0">
          <button
            onClick={onClose}
            className="w-full bg-green-600 hover:bg-green-500 text-white text-base font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-green-900/20 active:scale-[0.98]"
          >
            {translate('common.close')}
          </button>
        </div>

      </div>
    </div>
  );
};

export default TermsAndConditionsModal;
