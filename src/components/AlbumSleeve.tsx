import type { Album } from '../data/albums';

type Props = { album: Album; onSelect: (album: Album) => void };

export function AlbumSleeve({ album, onSelect }: Props) {
  return (
    <button className="sleeve" aria-label={`Open details for ${album.title} by ${album.artist}`}
      aria-haspopup="dialog" onClick={() => onSelect(album)}>
      <span className="artwork" role="img" aria-label="Sample artwork: an orange sun above a green landscape">
        <span className="art-title">{album.title}</span>
        <span className="sun" /><span className="landscape" />
        <span className="art-artist">{album.artist}</span>
      </span>
    </button>
  );
}
