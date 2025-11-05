import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import placeholderData from './placeholder-images.json';

const { placeholderImages } = placeholderData;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getImageUrl(id: string) {
  const image = placeholderImages.find(img => img.id === id);
  return {
    src: image?.imageUrl || 'https://placehold.co/400x600',
    hint: image?.imageHint || 'placeholder',
  };
}
