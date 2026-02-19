import { useMemo } from 'react';
import { shortcutsData } from '../data/shortcuts';
import type { ShortcutCategory } from '../types/shortcuts';

export function useShortcutSearch(query: string): ShortcutCategory[] {
  return useMemo(() => {
    if (!query || query.trim() === '') {
      return shortcutsData;
    }

    const searchTerm = query.toLowerCase().trim();

    return shortcutsData
      .map((category) => ({
        ...category,
        shortcuts: category.shortcuts.filter((shortcut) => {
          const keysMatch = shortcut.keys.some((key) =>
            key.toLowerCase().includes(searchTerm)
          );
          const descriptionMatch = shortcut.description
            .toLowerCase()
            .includes(searchTerm);
          return keysMatch || descriptionMatch;
        }),
      }))
      .filter((category) => category.shortcuts.length > 0);
  }, [query]);
}
