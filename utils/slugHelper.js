export function strToSlug(str) {
  const words = str.split(/\s+/);

  // Process each word
  const slugWords = words.map(word => {
    if (word === word.toUpperCase()) {
      return word;
    } else {
      return word.toLowerCase();
    }
  });

  return slugWords
    .join('-')
    .replace(/[^a-zA-Z0-9-]/g, '');
}

export function slugToStr(str) {
  return str
    .replace(/-/g, ' ')
    .replace(/(\b\w)/g, char => char.toUpperCase());
};