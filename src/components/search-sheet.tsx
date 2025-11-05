'use client';
import {
  Sheet,
  SheetContent,
} from '@/components/ui/sheet';
import { Input } from './ui/input';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react';

type SearchSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SearchSheet({ open, onOpenChange }: SearchSheetProps) {
  const router = useRouter();

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = formData.get('search') as string;
    if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      onOpenChange(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="top"
        className="p-0"
        showClose={false}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <form
              onSubmit={handleSearch}
              className="flex items-center gap-4 h-16 md:h-20"
            >
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input
                name="search"
                autoFocus
                placeholder="Search movies, genres, years..."
                className="h-auto border-0 bg-transparent text-base focus-visible:ring-0 focus-visible:ring-offset-0"
              />
               <button type="button" onClick={() => onOpenChange(false)} className="text-sm font-medium text-primary">Cancel</button>
            </form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
