import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import CategorySection from '../components/CategorySection';
import { useShortcutSearch } from '../hooks/useShortcutSearch';

export default function ShortcutsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const filteredCategories = useShortcutSearch(searchQuery);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Mac Keyboard Shortcuts
          </h1>
          <p className="text-muted-foreground">
            Master your Mac with these essential keyboard shortcuts
          </p>
        </div>

        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {filteredCategories.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">
              No shortcuts found matching "{searchQuery}"
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {filteredCategories.map((category) => (
              <CategorySection key={category.name} category={category} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
