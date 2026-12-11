const token = process.env.TELEGRAM_BOT_TOKEN;
const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
const baseUrl = process.argv[2];

if (!token || !secret || !baseUrl) {
  console.error('Set TELEGRAM_BOT_TOKEN and TELEGRAM_WEBHOOK_SECRET, then run: node scripts/set-telegram-webhook.mjs https://your-domain.example');
  process.exit(1);
}

const url = new URL('/api/telegram', baseUrl).toString();
const response = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ url, secret_token: secret, allowed_updates: ['message', 'callback_query'], drop_pending_updates: true }),
});
const result = await response.json();
if (!result.ok) {
  console.error(result.description || 'Webhook setup failed');
  process.exit(1);
}
console.log(`Webhook registered: ${url}`);
