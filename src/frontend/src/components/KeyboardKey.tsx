interface KeyboardKeyProps {
  keyName: string;
}

const macSymbols: Record<string, string> = {
  'cmd': '⌘',
  'command': '⌘',
  'opt': '⌥',
  'option': '⌥',
  'ctrl': '⌃',
  'control': '⌃',
  'shift': '⇧',
  'delete': '⌫',
  'return': '↩',
  'enter': '↩',
  'tab': '⇥',
  'esc': '⎋',
  'escape': '⎋',
  'space': '␣',
};

export default function KeyboardKey({ keyName }: KeyboardKeyProps) {
  if (!keyName) {
    return null;
  }

  const normalizedKey = keyName.toLowerCase().trim();
  const displayKey = macSymbols[normalizedKey] || keyName;

  return (
    <kbd className="inline-flex items-center justify-center min-w-[2rem] h-8 px-2 text-sm font-semibold bg-keyboard text-keyboard-foreground border border-keyboard-border rounded shadow-keyboard">
      {displayKey}
    </kbd>
  );
}
