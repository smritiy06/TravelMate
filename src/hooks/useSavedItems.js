import { useState, useCallback, useEffect } from 'react';
import { getSavedItems, saveItem, removeSavedItem, isItemSaved } from '../utils/storage.js';

export function useSavedItems() {
  const [savedItems, setSavedItems] = useState(() => getSavedItems());

  // Re-read from localStorage on mount
  useEffect(() => {
    setSavedItems(getSavedItems());
  }, []);

  const toggleSave = useCallback((item) => {
    const isSaved = isItemSaved(item.id, item.type);
    if (isSaved) {
      const updated = removeSavedItem(item.id, item.type);
      setSavedItems(updated);
    } else {
      const updated = saveItem(item);
      setSavedItems(updated);
    }
  }, []);

  const checkSaved = useCallback((id, type) => {
    return isItemSaved(id, type);
  }, [savedItems]);

  const removeItem = useCallback((id, type) => {
    const updated = removeSavedItem(id, type);
    setSavedItems(updated);
  }, []);

  return { savedItems, toggleSave, checkSaved, removeItem };
}
