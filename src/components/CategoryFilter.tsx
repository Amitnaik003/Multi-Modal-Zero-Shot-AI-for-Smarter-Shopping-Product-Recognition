import { Category, CategoryInfo } from '@/types/product';
import { categories } from '@/data/products';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import * as Icons from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: Category | null;
  onCategoryChange: (category: Category | null) => void;
}

const CategoryFilter = ({ selectedCategory, onCategoryChange }: CategoryFilterProps) => {
  const getIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    return IconComponent ? <IconComponent className="h-5 w-5" /> : null;
  };

  return (
    <div className="mb-8">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-3 pb-4">
          <Button
            variant={selectedCategory === null ? 'default' : 'outline'}
            onClick={() => onCategoryChange(null)}
            className={`flex items-center gap-2 shrink-0 ${
              selectedCategory === null
                ? 'bg-primary text-primary-foreground shadow-gold'
                : 'border-border hover:border-primary'
            }`}
          >
            <Icons.LayoutGrid className="h-5 w-5" />
            All Products
          </Button>
          
          {categories.map((category: CategoryInfo) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center gap-2 shrink-0 ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground shadow-gold'
                  : 'border-border hover:border-primary'
              }`}
            >
              {getIcon(category.icon)}
              {category.name}
            </Button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
};

export default CategoryFilter;
