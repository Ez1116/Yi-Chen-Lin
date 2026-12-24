// Single source of truth for the page order: nav, arrows and swipes all use it
export const pages = [
  { id: 'home', label: 'Home' },
  { id: 'publications', label: 'Publication' },
  { id: 'activity', label: 'Activity' },
  { id: 'developer', label: 'Resource' },
];

export const pageIndex = (id) => pages.findIndex((page) => page.id === id);
