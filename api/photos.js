import { list } from '@vercel/blob';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const photos = [];
    let cursor;
    do {
      const page = await list({ prefix: 'gallery/metadata/', cursor, limit: 1000 });
      for (const blob of page.blobs) {
        const response = await fetch(blob.url);
        if (response.ok) photos.push(await response.json());
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30');
    return res.status(200).json({ photos });
  } catch (error) {
    console.error('Gallery load failed', error);
    return res.status(500).json({ error: 'Could not load photos' });
  }
}
