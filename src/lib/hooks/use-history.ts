'use client';

import { useState, useEffect, useCallback } from 'react';

export type HistoryItem = {
  barcode: string;
  productName: string;
  date: string;
};

const HISTORY_STORAGE_KEY = 'scanpro-history';

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error('Failed to load history from localStorage:', error);
    }
    setIsLoaded(true);
  }, []);

  const addHistoryItem = useCallback((item: Omit<HistoryItem, 'date'>) => {
    setHistory((prevHistory) => {
      // Evitar duplicados basados en el código de barras
      const isDuplicate = prevHistory.some(h => h.barcode === item.barcode);
      if (isDuplicate) {
        return prevHistory;
      }
      
      const newItem: HistoryItem = {
        ...item,
        date: new Date().toISOString(),
      };
      
      const updatedHistory = [newItem, ...prevHistory];
      try {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updatedHistory));
      } catch (error) {
        console.error('Failed to save history to localStorage:', error);
      }
      return updatedHistory;
    });
  }, []);

  const exportHistory = () => {
    if (history.length === 0) return;

    const headers = ['Producto', 'Codigo de Barras', 'Fecha de Escaneo'];
    const rows = history.map(item => [
      `"${item.productName.replace(/"/g, '""')}"`,
      item.barcode,
      new Date(item.date).toLocaleString('es-ES')
    ]);

    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.href) {
      URL.revokeObjectURL(link.href);
    }
    link.href = URL.createObjectURL(blob);
    link.download = `historial_scanpro_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear history from localStorage:', error);
    }
  };


  return { history, isLoaded, addHistoryItem, exportHistory, clearHistory };
}
