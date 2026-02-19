import ShortcutCard from './ShortcutCard';
import type { ShortcutCategory } from '../types/shortcuts';

interface CategorySectionProps {
  category: ShortcutCategory;
}

export default function CategorySection({ category }: CategorySectionProps) {
  if (!category || !category.shortcuts || category.shortcuts.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="text-2xl font-bold text-foreground mb-6">
        {category.name}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {category.shortcuts.map((shortcut, index) => (
          <ShortcutCard key={`${category.name}-${index}`} shortcut={shortcut} />
        ))}
      </div>
    </section>
  );
}
