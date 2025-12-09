
import React, { useEffect, useState, useCallback } from 'react';
import { useTranslation } from '../i18n/i18nContext';
import { getHistory, clearHistory, getHistoryImage } from '../services/historyService';
import { HistoryRecord } from '../types';
import { ChevronLeftIcon } from './Icons';

interface HistoryViewProps {
  onBack: () => void;
  onSelectHistoryItem: (fiberType: 'abaca' | 'pina', grade: string, imageUrl: string) => void;
}

interface HistoryCardProps {
    item: HistoryRecord;
    onClick: () => void;
    translate: (key: string) => string;
}

const HistoryCard: React.FC<HistoryCardProps> = ({ item, onClick, translate }) => {
    const [imageUrl, setImageUrl] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;
        const fetchImage = async () => {
            const url = await getHistoryImage(item.id);
            if (isMounted) {
                setImageUrl(url);
            }
        };
        fetchImage();
        return () => { isMounted = false; };
    }, [item.id]);

    const date = new Date(item.timestamp);
    const dateString = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const timeString = date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });

    return (
        <div 
            onClick={onClick}
            className="group flex items-center p-3 sm:p-4 bg-gray-800/50 hover:bg-gray-800 rounded-2xl mb-3 border border-gray-700/50 hover:border-gray-600 transition-all duration-200 cursor-pointer active:scale-[0.98] backdrop-blur-sm"
        >
            {/* Thumbnail */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gray-700 overflow-hidden flex-shrink-0 mr-4 border border-gray-600/50 shadow-sm relative group-hover:border-green-500/30 transition-colors">
                {imageUrl ? (
                    <img src={imageUrl} alt={item.grade} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                ) : (
                    <div className="w-full h-full animate-pulse bg-gray-600"></div>
                )}
            </div>

            {/* Content Left */}
            <div className="flex-grow min-w-0 flex flex-col justify-center gap-0.5">
                <div className="flex items-center gap-2">
                    <h3 className="text-white font-bold text-lg leading-none tracking-tight">{item.grade}</h3>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider border ${item.fiberType === 'abaca' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}`}>
                        {item.fiberType === 'abaca' ? translate('home.abaca') : translate('home.pina')}
                    </span>
                </div>
                <p className="text-gray-400 text-xs font-medium flex items-center gap-1.5 mt-0.5">
                    <span className="text-green-400 font-semibold">{(item.confidence * 100).toFixed(0)}%</span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span>{translate('common.confidence')}</span>
                </p>
            </div>
            
            {/* Content Right (Date & Time Container) */}
            <div className="ml-4 flex flex-col items-end justify-center flex-shrink-0 min-w-[60px]">
                <span className="text-gray-300 text-xs font-semibold whitespace-nowrap">{dateString}</span>
                <span className="text-gray-500 text-[10px] mt-0.5 whitespace-nowrap font-medium">{timeString}</span>
            </div>

             {/* Arrow */}
            <div className="ml-3 text-gray-600 group-hover:text-green-400 transition-colors flex-shrink-0">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
            </div>
        </div>
    );
};

const HistoryView: React.FC<HistoryViewProps> = ({ onBack, onSelectHistoryItem }) => {
    const { translate } = useTranslation();
    const [history, setHistory] = useState<HistoryRecord[]>([]);
    const [showClearConfirm, setShowClearConfirm] = useState(false);

    const loadHistory = useCallback(() => {
        const data = getHistory();
        setHistory(data);
    }, []);

    useEffect(() => {
        loadHistory();
    }, [loadHistory]);

    const handleClearHistory = async () => {
        await clearHistory();
        setHistory([]);
        setShowClearConfirm(false);
    };

    const handleItemClick = async (item: HistoryRecord) => {
        const url = await getHistoryImage(item.id);
        if (url) {
            onSelectHistoryItem(item.fiberType, item.grade, url);
        }
    };

    return (
        <div className="w-full h-full bg-black text-white flex flex-col font-sans">
             {/* Header */}
             <header className="fixed top-0 left-0 right-0 bg-gray-900/90 backdrop-blur-md z-20 w-full px-4 border-b border-gray-800 transition-all duration-300">
                <div className="flex items-center justify-between w-full h-16 max-w-lg mx-auto">
                    <div className="flex items-center">
                         {/* Optional Back button */}
                         {/* <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors p-2 -ml-2 rounded-full hover:bg-gray-800">
                            <ChevronLeftIcon className="w-6 h-6" />
                        </button> */}
                         <h2 className="text-xl font-bold text-white tracking-tight">
                            {translate('history.title')}
                        </h2>
                    </div>
                    {history.length > 0 && (
                        <button 
                            onClick={() => setShowClearConfirm(true)}
                            className="bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-bold py-1.5 px-3 rounded-full transition-colors border border-red-500/20 active:scale-95"
                        >
                            {translate('history.clear')}
                        </button>
                    )}
                </div>
            </header>

            {/* List */}
            <main className="flex-grow pt-20 pb-28 px-4 overflow-y-auto custom-scrollbar w-full max-w-lg mx-auto">
                {history.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
                        <div className="w-20 h-20 bg-gray-800/50 rounded-full flex items-center justify-center mb-6 border border-gray-700/50">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-gray-600">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">{translate('history.empty')}</h3>
                        <p className="text-gray-400 text-sm max-w-xs leading-relaxed opacity-80">Scan some fibers to start building your history log.</p>
                    </div>
                ) : (
                    <div className="space-y-1">
                        {history.map((item) => (
                            <HistoryCard 
                                key={item.id} 
                                item={item} 
                                onClick={() => handleItemClick(item)} 
                                translate={translate}
                            />
                        ))}
                    </div>
                )}
            </main>

            {/* Clear Confirmation Modal */}
            {showClearConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
                    <div className="bg-gray-800 rounded-2xl max-w-xs w-full p-6 shadow-2xl border border-gray-700 transform transition-all scale-100">
                        <h3 className="text-lg font-bold text-white mb-2">{translate('history.clear')}?</h3>
                        <p className="text-gray-400 text-sm mb-6 leading-relaxed">{translate('history.confirmClear')}</p>
                        <div className="flex space-x-3">
                            <button 
                                onClick={() => setShowClearConfirm(false)}
                                className="flex-1 py-2.5 px-4 bg-gray-700 hover:bg-gray-600 rounded-xl text-white font-medium transition-colors text-sm"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleClearHistory}
                                className="flex-1 py-2.5 px-4 bg-red-500 hover:bg-red-600 rounded-xl text-white font-medium transition-colors text-sm shadow-lg shadow-red-500/20"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HistoryView;
