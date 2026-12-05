import type { Album } from '../data/albums';
import { AlbumSleeve } from './AlbumSleeve';

type Props = { album: Album; onSelect: (album: Album) => void };

export function Wall({ album, onSelect }: Props) {
  return (
    <section className="wall" aria-label="Your album wall">
      <AlbumSleeve album={album} onSelect={onSelect} />
      <p className="caption">{album.title} <span>- {album.artist}</span></p>
    </section>
  );
}
