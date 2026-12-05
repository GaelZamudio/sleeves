export type Album = {
  id: string;
  title: string;
  artist: string;
  description: string;
};

// A fictional record; real metadata and artwork providers come later.
export const sampleAlbum: Album = {
  id: 'still-life',
  title: 'Still Life',
  artist: 'Sleeves Studio',
  description: 'A fictional album with original CSS artwork, made to explore your first wall. Real albums will come later.',
};
