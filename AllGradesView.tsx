
import React, { useState, useEffect } from 'react';
import { useTranslation } from '../i18n/i18nContext';
import { ChevronLeftIcon } from './Icons';

interface GradeItem {
    grade: string;
    price: string;
    imageUrl: string;
}

interface AllGradesViewProps {
    onBack: () => void;
    abacaGrades: GradeItem[];
    pinaGrades: GradeItem[];
    onViewGradeDetails: (fiberType: 'abaca' | 'pina', grade: string, imageUrl: string) => void;
    isLoadingGrades: boolean;
}

// Skeleton list item reflecting the new list design
const SkeletonGradeItem: React.FC = () => {
    return (
        <div className="w-full flex items-center p-3 bg-gray-800 rounded-xl border border-gray-700/50 animate-pulse">
             <div className="w-16 h-16 bg-gray-700 rounded-lg flex-shrink-0"></div>
             <div className="ml-4 flex-1">
                 <div className="h-4 bg-gray-700 rounded w-1/4 mb-2"></div>
                 <div className="h-3 bg-gray-700 rounded w-1/3 opacity-50"></div>
             </div>
        </div>
    );
};

interface GradeListItemProps {
    item: GradeItem;
    fiberType: 'abaca' | 'pina';
    onViewGradeDetails: (fiberType: 'abaca' | 'pina', grade: string, imageUrl: string) => void;
}

const GradeListItem: React.FC<GradeListItemProps> = ({ item, fiberType, onViewGradeDetails }) => {
    const [isImageLoaded, setIsImageLoaded] = useState(false);

    useEffect(() => {
        setIsImageLoaded(false);
    }, [item.imageUrl]);

    return (
        <div
             onClick={() => onViewGradeDetails(fiberType, item.grade, item.imageUrl)}
             className="w-full flex items-center p-3 bg-gray-800 rounded-xl border border-gray-700 hover:border-green-500/50 active:bg-gray-700 transition-all duration-200 cursor-pointer group shadow-sm"
        >
            {/* Image Thumbnail */}
            <div 
                className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-700 border border-gray-600/30 group/image"
            >
                {!isImageLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-800 z-10">
                        <div className="w-4 h-4 border-2 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                )}
                 <img
                    key={item.imageUrl} // Forces remount when image URL changes
                    src={item.imageUrl}
                    alt={`${item.grade} Fiber`}
                    className={`w-full h-full object-cover transition-opacity duration-300 ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
                    onLoad={() => setIsImageLoaded(true)}
                    onError={() => setIsImageLoaded(true)}
                />
            </div>
            
            {/* Content */}
            <div className="ml-4 flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-white font-bold text-lg leading-none">{item.grade}</h3>
                     <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold uppercase border ${fiberType === 'abaca' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}`}>
                        {fiberType === 'abaca' ? 'Abaca' : 'Piña'}
                    </span>
                </div>
                <p className="text-sm font-medium text-gray-400 truncate">
                    {item.price}
                </p>
            </div>

            {/* Arrow */}
            <div className="ml-2 text-gray-500 group-hover:text-green-400 transition-colors">
                 <ChevronLeftIcon className="w-5 h-5 rotate-180" />
            </div>
        </div>
    );
};


const AllGradesView: React.FC<AllGradesViewProps> = ({ onBack, abacaGrades, pinaGrades, onViewGradeDetails, isLoadingGrades }) => {
    const { translate } = useTranslation();
    const [activeFiberType, setActiveFiberType] = useState<'abaca' | 'pina'>('abaca');

    const renderGradeList = (grades: GradeItem[], fiberType: 'abaca' | 'pina') => (
        <div className="flex flex-col gap-3 pb-20">
            {isLoadingGrades ? (
                Array.from({ length: 8 }).map((_, index) => <SkeletonGradeItem key={index} />)
            ) : (
                grades.map((item) => {
                    return (
                        <GradeListItem
                            key={`${fiberType}-${item.grade}`}
                            item={item}
                            fiberType={fiberType}
                            onViewGradeDetails={onViewGradeDetails}
                        />
                    );
                })
            )}
        </div>
    );

    const activeGrades = activeFiberType === 'abaca' ? abacaGrades : pinaGrades;

    return (
        <div className="w-full h-full bg-black text-white flex flex-col font-sans">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 bg-gray-900/95 backdrop-blur-md z-20 w-full px-2 border-b border-gray-800 shadow-sm transition-all">
                <div className="flex items-center justify-between w-full h-16 max-w-2xl mx-auto">
                    {/* Left side: Back button and Title */}
                    <div className="flex items-center gap-2">
                        <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors p-2 -ml-2 rounded-full hover:bg-gray-800" aria-label={translate('common.back')}>
                            <ChevronLeftIcon className="w-6 h-6" />
                        </button>
                        <h2 className="text-xl font-bold text-white tracking-tight">
                            {translate('allGrades.title')}
                        </h2>
                    </div>

                    {/* Right side: Fiber type selector */}
                    <div className="inline-flex bg-gray-800 rounded-full p-1 flex-shrink-0 border border-gray-700/50">
                        <button onClick={() => setActiveFiberType('abaca')} className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wide rounded-full transition-all ${activeFiberType === 'abaca' ? 'bg-green-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-300'}`}>{translate('home.abaca')}</button>
                        <button onClick={() => setActiveFiberType('pina')} className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wide rounded-full transition-all ${activeFiberType === 'pina' ? 'bg-green-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-300'}`}>{translate('home.pina')}</button>
                    </div>
                </div>
            </header>

            {/* Main Content - Scrollable */}
            <main className="flex-grow flex flex-col px-3 overflow-y-auto custom-scrollbar min-h-0 pt-20 max-w-2xl mx-auto w-full">
                {renderGradeList(activeGrades, activeFiberType)}
            </main>
        </div>
    );
};

export default AllGradesView;
