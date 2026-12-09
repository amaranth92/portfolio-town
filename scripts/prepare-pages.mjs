import { copyFile, mkdir } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const index = new URL('index.html', dist);

// Keep direct visits and refreshes on GitHub Pages on the same build.
const shells = ['404.html', 'en/index.html', 'ko/index.html',
  'en/chat/index.html', 'ko/chat/index.html'];

await Promise.all(shells.map(async (path) => {
  const target = new URL(path, dist);
  await mkdir(new URL('.', target), { recursive: true });
  await copyFile(index, target);
}));

await copyFile(new URL('../.nojekyll', import.meta.url),
  new URL('.nojekyll', dist));
