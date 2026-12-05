import { useState } from 'react';
import { sampleAlbum } from './data/albums';
import type { Album } from './data/albums';
import { Wall } from './components/Wall';
import { AlbumDetails } from './components/AlbumDetails';

export function App() {
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);

  return (
    <>
      <header><a className="wordmark" href="/">sleeves</a><span className="location">THE WALL</span></header>
      <main>
        <div className="intro">
          <p className="eyebrow">A PLACE FOR YOUR MUSIC</p>
          <h1>Keep it close.</h1><p>The records that stay with you.</p>
        </div>
        <Wall album={sampleAlbum} onSelect={setSelectedAlbum} />
        <p className="hint">Every record has a place. This one is a beginning.</p>
      </main>
      <footer><span>A wall for the music that lives with you.</span><span>01 / A FIRST SLEEVE</span></footer>
      <AlbumDetails album={selectedAlbum} onClose={() => setSelectedAlbum(null)} />
    </>
  );
}
