'use client';

import { useEffect } from 'react';
import { useHistory } from '@/lib/hooks/use-history';

type AddToHistoryProps = {
  barcode: string;
  productName: string;
};

export function AddToHistory({ barcode, productName }: AddToHistoryProps) {
  const { addHistoryItem } = useHistory();

  useEffect(() => {
    if (barcode && productName) {
      addHistoryItem({ barcode, productName });
    }
  }, [barcode, productName, addHistoryItem]);

  return null;
}
