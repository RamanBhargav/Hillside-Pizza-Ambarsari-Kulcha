export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function toTitleCase(str: string): string {
  // Respect established culinary capitalizations
  return str
    .toLowerCase()
    .split(' ')
    .map((word) => {
      if (word.length === 0) return word;
      if (word.startsWith('(')) {
        return '(' + word.charAt(1).toUpperCase() + word.slice(2);
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}
