import KeyboardKey from './KeyboardKey';
import type { Shortcut } from '../types/shortcuts';

interface ShortcutCardProps {
  shortcut: Shortcut;
}

export default function ShortcutCard({ shortcut }: ShortcutCardProps) {
  if (!shortcut || !shortcut.keys || shortcut.keys.length === 0) {
    return null;
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-lg transition-shadow">
      <div className="flex flex-wrap gap-2 mb-3">
        {shortcut.keys.map((key, index) => (
          <KeyboardKey key={`${key}-${index}`} keyName={key} />
        ))}
      </div>
      <p className="text-sm text-card-foreground">{shortcut.description}</p>
    </div>
  );
}
