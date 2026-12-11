import { put, list, del } from '@vercel/blob';

const categories = ['Events', 'Activities', 'Partnerships', 'Team', 'Community'];
const token = process.env.TELEGRAM_BOT_TOKEN;
const ownerId = process.env.TELEGRAM_OWNER_ID;

async function telegram(method, body) {
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const result = await response.json();
  if (!result.ok) throw new Error(`${method}: ${result.description}`);
  return result.result;
}

async function metadata() {
  const items = [];
  let cursor;
  do {
    const page = await list({ prefix: 'gallery/metadata/', cursor, limit: 1000 });
    for (const blob of page.blobs) {
      const response = await fetch(blob.url);
      if (response.ok) items.push({ ...(await response.json()), metadataUrl: blob.url });
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function parseCaption(caption = '') {
  const match = caption.match(/^#(Events|Activities|Partnerships|Team|Community)\b\s*/i);
  const category = categories.find((item) => item.toLowerCase() === match?.[1].toLowerCase()) || 'Activities';
  return { category, caption: caption.replace(/^#(Events|Activities|Partnerships|Team|Community)\b\s*/i, '').trim().slice(0, 300) };
}

async function showList(chatId, page = 0, editMessageId) {
  const photos = await metadata();
  const totalPages = Math.max(1, Math.ceil(photos.length / 8));
  const current = Math.min(Math.max(0, page), totalPages - 1);
  const entries = photos.slice(current * 8, current * 8 + 8);
  const keyboard = entries.map((photo) => [{ text: `Remove · ${(photo.caption || photo.category).slice(0, 28)}`, callback_data: `remove:${photo.id}:${current}` }]);
  const nav = [];
  if (current > 0) nav.push({ text: '◀ Previous', callback_data: `page:${current - 1}` });
  if (current < totalPages - 1) nav.push({ text: 'Next ▶', callback_data: `page:${current + 1}` });
  if (nav.length) keyboard.push(nav);
  const body = { chat_id: chatId, text: `Website photos: ${photos.length}\nPage ${current + 1} of ${totalPages}${photos.length ? '\nTap a photo below to remove it.' : '\nSend me a photo to add one.'}`, reply_markup: { inline_keyboard: keyboard } };
  if (editMessageId) return telegram('editMessageText', { ...body, message_id: editMessageId });
  return telegram('sendMessage', body);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!token || !ownerId || !process.env.TELEGRAM_WEBHOOK_SECRET || !process.env.BLOB_READ_WRITE_TOKEN) return res.status(503).end();
  if (req.headers['x-telegram-bot-api-secret-token'] !== process.env.TELEGRAM_WEBHOOK_SECRET) return res.status(403).end();
  const update = req.body || {};
  const message = update.message;
  const callback = update.callback_query;
  const senderId = String(message?.from?.id ?? callback?.from?.id ?? '');
  if (senderId !== ownerId || (message && message.chat.type !== 'private') || (callback && callback.message?.chat?.type !== 'private')) return res.status(200).json({ ok: true });
  try {
    if (message?.photo?.length) {
      const best = message.photo.at(-1);
      const file = await telegram('getFile', { file_id: best.file_id });
      const imageResponse = await fetch(`https://api.telegram.org/file/bot${token}/${file.file_path}`);
      if (!imageResponse.ok) throw new Error('Telegram image download failed');
      const image = Buffer.from(await imageResponse.arrayBuffer());
      if (image.length > 15_000_000) { await telegram('sendMessage', { chat_id: message.chat.id, text: 'This photo is too large. Please send one under 15 MB.' }); return res.status(200).json({ ok: true }); }
      const id = String(message.message_id);
      const existing = await list({ prefix: `gallery/metadata/${id}.json`, limit: 1 });
      if (existing.blobs.some((item) => item.pathname === `gallery/metadata/${id}.json`)) return res.status(200).json({ ok: true });
      const photoBlob = await put(`gallery/photos/${id}.jpg`, image, { access: 'public', contentType: 'image/jpeg', addRandomSuffix: false, allowOverwrite: true });
      const { category, caption } = parseCaption(message.caption);
      const record = { id, url: photoBlob.url, category, caption, createdAt: new Date(message.date * 1000).toISOString() };
      await put(`gallery/metadata/${id}.json`, JSON.stringify(record), { access: 'public', contentType: 'application/json', addRandomSuffix: false });
      await telegram('sendMessage', { chat_id: message.chat.id, text: `Added to website under ${category}.${caption ? `\n${caption}` : ''}\nUse /list to manage photos.` });
    } else if (message?.text?.startsWith('/list')) {
      await showList(message.chat.id);
    } else if (message?.text?.startsWith('/start') || message?.text?.startsWith('/help')) {
      await telegram('sendMessage', { chat_id: message.chat.id, text: 'Send a photo to publish it. Add an optional caption; start it with #Events, #Activities, #Partnerships, #Team, or #Community to choose a category. Use /list to view and remove photos.' });
    } else if (callback?.data) {
      const [action, value, pageText] = callback.data.split(':');
      if (action === 'remove' && /^\d+$/.test(value)) {
        const photos = await metadata();
        const photo = photos.find((item) => item.id === value);
        if (photo) await del([photo.url, photo.metadataUrl]);
        await telegram('answerCallbackQuery', { callback_query_id: callback.id, text: photo ? 'Removed from website' : 'Photo already removed' });
        await showList(callback.message.chat.id, Number(pageText) || 0, callback.message.message_id);
      } else if (action === 'page') {
        await telegram('answerCallbackQuery', { callback_query_id: callback.id });
        await showList(callback.message.chat.id, Number(value) || 0, callback.message.message_id);
      }
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Telegram webhook failed', error);
    return res.status(500).json({ error: 'Processing failed' });
  }
}
