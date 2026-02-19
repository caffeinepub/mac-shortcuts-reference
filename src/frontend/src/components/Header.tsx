import { Keyboard } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center">
        <div className="flex items-center gap-2">
          <Keyboard className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-foreground">Mac Shortcuts</span>
        </div>
      </div>
    </header>
  );
}
