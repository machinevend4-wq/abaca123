
import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import type { View, AnalysisResult, Prediction, AbacaGrade, AbacaDetails } from './types';
import BottomNav from './components/BottomNav';
import CameraView from './components/CameraView';
import ResultsView from './components/ResultsView';
import AllGradesView from './components/AllGradesView';
import TermsAndConditionsModal from './components/TermsAndConditionsModal';
import SearchResultsView from './components/SearchResultsView';
import HomeView from './components/HomeView';
import HistoryView from './components/HistoryView';
import SettingsView from './components/SettingsView';
// Removed SplashScreen import
import SubscriptionView from './components/SubscriptionView'; 
import { getFiberDetails } from './services/mockFiberService';
import { db } from './services/firebase';
import { getImage, storeImage } from './services/imageCacheService';
import { useTranslation, I18nProvider } from './i18n/i18nContext';
import { addToHistory } from './services/historyService';

interface GradeItem {
  grade: string;
  price: string;
  imageUrl: string;
}

// Initial Data - Updated S2 image to a real Unsplash image for SubscriptionView display
const initialAbacaGradesData: GradeItem[] = [
    { grade: 'S2', price: '₱75.00', imageUrl: 'https://images.unsplash.com/photo-1596753092525-26a642e05452?q=80&w=800&auto=format&fit=crop' },
    { grade: 'S3', price: '₱25.00', imageUrl: 'https://placehold.co/300x300/18181b/4ade80/png?text=S3' },
    { grade: 'H', price: '₱25.00', imageUrl: 'https://placehold.co/300x300/18181b/4ade80/png?text=H' },
    { grade: 'G', price: '₱57.00 - ₱58.00', imageUrl: 'https://placehold.co/300x300/18181b/4ade80/png?text=G' },
    { grade: 'JK', price: '₱20.00', imageUrl: 'https://placehold.co/300x300/18181b/4ade80/png?text=JK' },
    { grade: 'M1', price: '₱15.00', imageUrl: 'https://placehold.co/300x300/18181b/4ade80/png?text=M1' },
    { grade: 'Y1', price: '₱110.00 - ₱125.00', imageUrl: 'https://placehold.co/300x300/18181b/4ade80/png?text=Y1' },
    { grade: 'Y2', price: '₱90.00 - ₱105.00', imageUrl: 'https://placehold.co/300x300/18181b/4ade80/png?text=Y2' },
    { grade: 'I', price: '₱65.00 - ₱70.00', imageUrl: 'https://placehold.co/300x300/18181b/4ade80/png?text=I' },
    { grade: 'EF', price: '₱150.00', imageUrl: 'https://placehold.co/300x300/18181b/4ade80/png?text=EF' },
];

const initialPinaGradesData: GradeItem[] = [
    { grade: 'Lino', price: '₱1,000 - ₱1,250 /m', imageUrl: 'https://placehold.co/300x300/18181b/facc15/png?text=Lino' },
    { grade: 'Bastos', price: '₱750 - ₱1,000 /m', imageUrl: 'https://placehold.co/300x300/18181b/facc15/png?text=Bastos' },
    { grade: 'Seda', price: '₱1,250 - ₱1,500 /m', imageUrl: 'https://placehold.co/300x300/18181b/facc15/png?text=Seda' },
    { grade: 'Jusi', price: '₱900 - ₱1,100 /m', imageUrl: 'https://placehold.co/300x300/18181b/facc15/png?text=Jusi' }
];


const AppContent: React.FC = () => {
  const { translate } = useTranslation();
  // showSplash state removed
  const [showSubscription, setShowSubscription] = useState(true); // State for subscription screen, defaults to true
  const [view, setView] = useState<View>('home');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [showTermsModal, setShowTermsModal] = useState(false);

  // States for grade data
  const [abacaGrades, setAbacaGrades] = useState<GradeItem[]>(initialAbacaGradesData);
  const [pinaGrades, setPinaGrades] = useState<GradeItem[]>(initialPinaGradesData);

  // New loading states for all grades data
  const [isLoadingGrades, setIsLoadingGrades] = useState(true);
  const initialAbacaFirebaseLoadComplete = useRef(false);
  const initialPinaFirebaseLoadComplete = useRef(false);

  // State for direct upload from HomeView
  const [triggerUploadInCameraView, setTriggerUploadInCameraView] = useState(false);

  // New state for search results
  const [searchedGradeName, setSearchedGradeName] = useState<string | null>(null);
  const [searchedFiberType, setSearchedFiberType] = useState<'abaca' | 'pina' | null>(null);
  const [searchedImageUrl, setSearchedImageUrl] = useState<string | null>(null);
  const [searchAnalysisResult, setSearchAnalysisResult] = useState<AbacaDetails | null>(null);

  // Track previous view for back navigation
  const [previousView, setPreviousView] = useState<View | null>(null);

  // handleSplashFinish removed

  const handleSubscriptionClose = () => {
      setShowSubscription(false);
  };

  // Firebase listener
  useEffect(() => {
    const loadCachedImages = async () => {
      const cachedAbacaGrades = [...initialAbacaGradesData];
      for (let i = 0; i < cachedAbacaGrades.length; i++) {
        const key = `abaca-${cachedAbacaGrades[i].grade}`;
        const cachedImage = await getImage(key);
        if (cachedImage) {
          cachedAbacaGrades[i] = { ...cachedAbacaGrades[i], imageUrl: cachedImage };
        }
      }
      setAbacaGrades(cachedAbacaGrades);

      const cachedPinaGrades = [...initialPinaGradesData];
      for (let i = 0; i < cachedPinaGrades.length; i++) {
        const key = `pina-${cachedPinaGrades[i].grade}`;
        const cachedImage = await getImage(key);
        if (cachedImage) {
          cachedPinaGrades[i] = { ...cachedPinaGrades[i], imageUrl: cachedImage };
        }
      }
      setPinaGrades(cachedPinaGrades);
    };

    loadCachedImages();

    const unsubscribeAbaca = db.ref('fibers/abaca').on('value', (snapshot: any) => {
      const dbAbacaGrades = snapshot.val();
      setAbacaGrades(prevGrades =>
        initialAbacaGradesData.map(initialGrade => {
          const dbData = dbAbacaGrades?.[initialGrade.grade]; 
          let imageUrl = initialGrade.imageUrl;

          if (dbData && dbData.imageUrl) {
            imageUrl = dbData.imageUrl;
            if (imageUrl.startsWith('data:')) {
              storeImage(`abaca-${initialGrade.grade}`, imageUrl);
            }
          }
          return { ...initialGrade, imageUrl: imageUrl };
        })
      );
      if (!initialAbacaFirebaseLoadComplete.current) {
          initialAbacaFirebaseLoadComplete.current = true;
          if (initialPinaFirebaseLoadComplete.current) {
              setIsLoadingGrades(false); 
          }
      }
    });

    const unsubscribePina = db.ref('fibers/pina').on('value', (snapshot: any) => {
      const dbPinaGrades = snapshot.val();
      setPinaGrades(prevGrades =>
        initialPinaGradesData.map(initialGrade => {
          const dbData = dbPinaGrades?.[initialGrade.grade]; 
          let imageUrl = initialGrade.imageUrl;

          if (dbData && dbData.imageUrl) {
            imageUrl = dbData.imageUrl;
            if (imageUrl.startsWith('data:')) {
              storeImage(`pina-${initialGrade.grade}`, imageUrl);
            }
          }
          return { ...initialGrade, imageUrl: imageUrl };
        })
      );
      if (!initialPinaFirebaseLoadComplete.current) {
          initialPinaFirebaseLoadComplete.current = true;
          if (initialAbacaFirebaseLoadComplete.current) {
              setIsLoadingGrades(false); 
          }
      }
    });

    return () => {
      db.ref('fibers/abaca').off('value', unsubscribeAbaca);
      db.ref('fibers/pina').off('value', unsubscribePina);
    };
  }, []); 

  const handleUpdateGradeImage = useCallback(async (fiberType: 'abaca' | 'pina', grade: string, file: File) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      const base64Image = reader.result as string;
      await storeImage(`${fiberType}-${grade}`, base64Image);
      
      if (fiberType === 'abaca') {
        setAbacaGrades(prevGrades =>
          prevGrades.map(item =>
            item.grade === grade ? { ...item, imageUrl: base64Image } : item
          )
        );
      } else { 
        setPinaGrades(prevGrades =>
          prevGrades.map(item =>
            item.grade === grade ? { ...item, imageUrl: base64Image } : item
          )
        );
      }

      try {
        await db.ref(`fibers/${fiberType}/${grade}/imageUrl`).set(base64Image);
      } catch (error) {
        console.error("Error uploading image to Firebase:", error);
      }
    };
  }, []);

  const handleCameraIconClick = useCallback(() => {
    setTriggerUploadInCameraView(false); 
    setView('camera');
  }, []);

  const handleScanClick = useCallback(() => {
    setTriggerUploadInCameraView(false); 
    setView('camera');
  }, []);

  const handleUploadFromHomeClick = useCallback(() => {
    setTriggerUploadInCameraView(true); 
    setView('camera');
  }, []);

  const onFileUploadTriggered = useCallback(() => {
    setTriggerUploadInCameraView(false); 
  }, []);

  const handleCloseCamera = useCallback(() => {
    setView('home');
    setCapturedImage(null);
    setAnalysisResult(null); 
    setTriggerUploadInCameraView(false); 
  }, []);

  const handleCapture = useCallback(async (imageSrc: string, prediction: Prediction) => {
    setCapturedImage(imageSrc);
    setAnalysisResult(null); 
    setView('results');

    try {
      const grade = prediction.className as AbacaGrade;
      const details = await getFiberDetails('abaca', grade);
      setAnalysisResult({
        grade,
        confidence: prediction.probability,
        ...details
      });

      // Save to history only if it's a valid grade (even 'Unknown' is a result)
      await addToHistory({
        grade,
        confidence: prediction.probability,
        fiberType: 'abaca',
        imageSrc
      });

    } catch (error: any) {
      console.error("Failed to get abaca details:", error);
      setAnalysisResult({
        grade: prediction.className as AbacaGrade,
        confidence: prediction.probability,
        description: translate('common.genericErrorDesc'), 
        price: "N/A",
        uses: ["-"]
      });
    }
  }, [translate]);
  
  const handleScanAgain = useCallback(() => {
      setCapturedImage(null);
      setAnalysisResult(null);
      setView('camera');
  }, []);

  const handleViewAllGradesClick = useCallback(() => {
    setView('allGrades');
  }, []);

  const handleBackFromAllGrades = useCallback(() => {
    setView('home');
  }, []);

  const handleOpenTermsModal = useCallback(() => {
    setShowTermsModal(true);
  }, []);

  const handleCloseTermsModal = useCallback(() => {
    setShowTermsModal(false);
  }, []);

  const handleViewGradeDetails = useCallback(async (fiberType: 'abaca' | 'pina', grade: string, imageUrl: string) => {
    setPreviousView(view); 
    setSearchedGradeName(grade);
    setSearchedFiberType(fiberType);
    setSearchedImageUrl(imageUrl);
    setSearchAnalysisResult(null); 
    setView('searchResults');

    try {
      const details = await getFiberDetails(fiberType, grade);
      setSearchAnalysisResult(details);
    } catch (error: any) {
      console.error(`Failed to get ${fiberType} details for ${grade}:`, error);
      setSearchAnalysisResult({
        description: translate('common.genericErrorDesc'), 
        price: "N/A",
        uses: ["-"]
      });
    }
  }, [view, translate]); 

  const handleBackFromSearchResults = useCallback(() => {
    if (previousView === 'allGrades') {
      setView('allGrades');
    } else if (previousView === 'history') {
      setView('history');
    } else {
      setView('home');
    }
    setSearchedGradeName(null);
    setSearchedFiberType(null);
    setSearchedImageUrl(null);
    setSearchAnalysisResult(null);
    setPreviousView(null); 
  }, [previousView]);

  const handleNavigate = useCallback((newView: View) => {
      setView(newView);
  }, []);

  const handleBackToHome = useCallback(() => {
    setView('home');
  }, []);

  const handleSettingsClick = useCallback(() => {
    setView('settings');
  }, []);

  const renderContent = () => {
    switch (view) {
      case 'camera':
        return <CameraView onCapture={handleCapture} onClose={handleCloseCamera} shouldTriggerFileUpload={triggerUploadInCameraView} onFileUploadTriggered={onFileUploadTriggered} />;
      case 'results':
        return capturedImage ? <ResultsView result={analysisResult} imageSrc={capturedImage} onScanAgain={handleScanAgain} /> : <HomeView onScanClick={handleScanClick} onUploadClick={handleUploadFromHomeClick} onViewAllGradesClick={handleViewAllGradesClick} abacaGrades={abacaGrades} pinaGrades={pinaGrades} onOpenTermsModal={handleOpenTermsModal} onViewGradeDetails={handleViewGradeDetails} isLoadingGrades={isLoadingGrades} onSettingsClick={handleSettingsClick} />;
      case 'allGrades':
        return <AllGradesView onBack={handleBackFromAllGrades} abacaGrades={abacaGrades} pinaGrades={pinaGrades} onViewGradeDetails={handleViewGradeDetails} isLoadingGrades={isLoadingGrades} />;
      case 'searchResults':
        return searchedGradeName && searchedImageUrl ? (
          <SearchResultsView 
            fiberType={searchedFiberType || 'abaca'}
            grade={searchedGradeName} 
            imageSrc={searchedImageUrl} 
            result={searchAnalysisResult} 
            onBackHome={handleBackFromSearchResults} 
          />
        ) : <HomeView onScanClick={handleScanClick} onUploadClick={handleUploadFromHomeClick} onViewAllGradesClick={handleViewAllGradesClick} abacaGrades={abacaGrades} pinaGrades={pinaGrades} onOpenTermsModal={handleOpenTermsModal} onViewGradeDetails={handleViewGradeDetails} isLoadingGrades={isLoadingGrades} onSettingsClick={handleSettingsClick} />;
      case 'history':
        return <HistoryView onBack={handleBackToHome} onSelectHistoryItem={handleViewGradeDetails} />;
      case 'settings':
        return <SettingsView onBack={handleBackToHome} onTermsClick={handleOpenTermsModal} />;
      case 'home':
      default:
        return <HomeView onScanClick={handleScanClick} onUploadClick={handleUploadFromHomeClick} onViewAllGradesClick={handleViewAllGradesClick} abacaGrades={abacaGrades} pinaGrades={pinaGrades} onOpenTermsModal={handleOpenTermsModal} onViewGradeDetails={handleViewGradeDetails} isLoadingGrades={isLoadingGrades} onSettingsClick={handleSettingsClick} />;
    }
  };

  return (
    <div className="h-screen w-screen bg-gray-900 flex flex-col font-sans overflow-hidden">
      {/* SplashScreen component removed */}
      {showSubscription && (
        <SubscriptionView 
            onClose={handleSubscriptionClose} 
            headerImage={abacaGrades.length > 0 ? abacaGrades[0].imageUrl : undefined}
        />
      )}
      <div className="relative flex-grow h-full">
        <div className="w-full h-full bg-black">
          {renderContent()}
        </div>
      </div>
      {(view === 'home' || view === 'history') && ( 
        <div className="absolute bottom-0 left-0 right-0 z-30">
          <BottomNav 
            onCameraClick={handleCameraIconClick} 
            activeView={view}
            onNavigate={handleNavigate}
          />
        </div>
      )}
      <TermsAndConditionsModal isOpen={showTermsModal} onClose={handleCloseTermsModal} />
    </div>
  );
};

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  );
}
