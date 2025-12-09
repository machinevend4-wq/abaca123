
import { HistoryRecord } from '../types';
import { storeImage, getImage, deleteImage } from './imageCacheService';

const HISTORY_KEY = 'scan_history';

export const getHistory = (): HistoryRecord[] => {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to load history", e);
    return [];
  }
};

export const addToHistory = async (item: Omit<HistoryRecord, 'id' | 'timestamp'> & { imageSrc: string }) => {
  try {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    const timestamp = Date.now();
    
    // 1. Store image in IndexedDB to avoid LocalStorage limits
    await storeImage(`history-${id}`, item.imageSrc);

    // 2. Store metadata in LocalStorage
    const historyItem: HistoryRecord = {
      id,
      timestamp,
      grade: item.grade,
      confidence: item.confidence,
      fiberType: item.fiberType
    };

    const currentHistory = getHistory();
    // Limit to 50 items
    const newHistory = [historyItem, ...currentHistory].slice(0, 50);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  } catch (e) {
    console.error("Failed to save history", e);
  }
};

export const clearHistory = async () => {
    try {
        const currentHistory = getHistory();
        for (const item of currentHistory) {
            await deleteImage(`history-${item.id}`);
        }
        localStorage.removeItem(HISTORY_KEY);
    } catch (e) {
        console.error("Failed to clear history", e);
    }
};

export const getHistoryImage = async (id: string): Promise<string | null> => {
    return await getImage(`history-${id}`);
};
