import React from 'react';
import { useTranslation } from '../i18n/i18nContext';
import { AbacaIcon, PinaIcon } from './Icons';

interface FiberSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAbaca: () => void;
}

const FiberSelectorModal: React.FC<FiberSelectorModalProps> = ({ isOpen, onClose, onSelectAbaca }) => {
    const { translate } = useTranslation();

    return (
        <div
            className={`fixed inset-0 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            aria-modal="true"
            role="dialog"
        >
            {/* Backdrop with a cutout for the camera button */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                style={{
                    maskImage: 'radial-gradient(circle 38px at center calc(100% - 42px), transparent 99%, black 100%)',
                    WebkitMaskImage: 'radial-gradient(circle 38px at center calc(100% - 42px), transparent 99%, black 100%)'
                }}
                onClick={onClose}
            ></div>

            {/* Container for the animating elements, centered on the camera icon position */}
            <div
                className={`absolute left-1/2 bottom-[42px] -translate-x-1/2 w-[260px] h-[65px] transition-all duration-300 ease-out pointer-events-none ${isOpen ? 'opacity-100 -translate-y-16' : 'opacity-0 -translate-y-8'}`}
                aria-hidden={!isOpen}
            >
                {/* Curved Container with two buttons inside */}
                <div
                    className="relative w-full h-full bg-gray-800/80 backdrop-blur-md border-t-2 border-x-2 border-gray-600 flex overflow-hidden pointer-events-auto"
                    style={{
                        borderRadius: '130px 130px 0 0', // Creates the top semi-circle shape
                    }}
                >
                    {/* Left side button (Abaca) */}
                    <button
                        onClick={onSelectAbaca}
                        className="group flex-1 flex flex-col items-center justify-center text-white font-semibold text-sm transition-colors duration-200 hover:bg-green-500/30 disabled:opacity-50 relative focus:outline-none focus:bg-green-500/30"
                        disabled={!isOpen}
                        aria-label={translate('home.abaca')}
                    >
                        <AbacaIcon className="w-7 h-7 text-green-300 mb-0.5 transition-transform group-hover:scale-110" />
                        <span>{translate('home.abaca')}</span>
                    </button>
                    
                    {/* Divider */}
                    <div className="w-px h-1/2 bg-gray-600 self-center"></div>

                    {/* Right side (Piña) */}
                    <div className="group flex-1 flex flex-col items-center justify-center text-gray-500 font-semibold text-sm cursor-not-allowed relative">
                        <div className="relative">
                            <PinaIcon className="w-7 h-7 text-yellow-300/60 mb-0.5" />
                        </div>
                        <span>{translate('home.pina')}</span>
                        <span className="absolute top-1 right-2 bg-yellow-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow z-10">
                            {translate('common.comingSoon')}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FiberSelectorModal;