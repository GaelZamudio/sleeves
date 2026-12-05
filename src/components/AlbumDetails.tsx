import { useEffect, useRef } from 'react';
import type { Album } from '../data/albums';

type Props = { album: Album | null; onClose: () => void };

export function AlbumDetails({ album, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (album && !element.open) element.showModal();
    if (!album && element.open) element.close();
  }, [album]);

  return (
    <dialog ref={dialog} aria-labelledby="album-title" onClose={onClose}>
      <form method="dialog"><button className="close" aria-label="Close album details">Close</button></form>
      {album && <>
        <p className="eyebrow">ON YOUR WALL</p>
        <h2 id="album-title">{album.title}</h2>
        <p>{album.artist}</p>
        <p className="description">{album.description}</p>
      </>}
    </dialog>
  );
}
