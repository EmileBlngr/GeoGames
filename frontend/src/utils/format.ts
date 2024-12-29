export const normalizeString = (str: string) => {
  return str
    .toLowerCase() // Convert to lowercase
    .normalize('NFD') // Decompose accented characters into base characters and diacritics
    .replace(/[\u0300-\u036f]/g, ''); // Remove diacritic marks
};

export const areStringsEqual = (str1: string, str2: string): boolean => {
  return normalizeString(str1) === normalizeString(str2);
};
