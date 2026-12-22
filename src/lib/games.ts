import { getCollection, type CollectionEntry } from 'astro:content';

export type Game = CollectionEntry<'games'>;

export const getGames = async () => (await getCollection('games')).sort((a, b) => a.data.order - b.data.order);

/** "Version 1.6.8", but just "Preview 1.1". */
export const versionLabel = (game: Game) => game.data.version.replace(/^(?=\d)/, 'Version ');

export const releaseDate = (game: Game) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(game.data.released);

export const isoDate = (game: Game) => game.data.released.toISOString().slice(0, 10);

export const downloadUrl = (id: string, d: { file?: string; url?: string }) =>
  d.url ?? `https://github.com/rampage-trainer/${id}/releases/latest/download/${d.file}`;

/** Escapes text and turns `backticks` into <code>. */
export const inline = (text: string) =>
  text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
