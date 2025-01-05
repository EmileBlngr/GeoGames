export const shouldExcludeNavIndicator = (path: string) => {
  return (
    path === '/' ||
    path === '/home' ||
    path === '/mes-quiz' ||
    path === '/tous-les-quiz' ||
    path === '/conquete-du-monde' ||
    path.startsWith('/deroulement-quiz')
  );
};

export const shouldExcludeNavBar = (path: string) => {
  return path.startsWith('/deroulement-quiz');
};
