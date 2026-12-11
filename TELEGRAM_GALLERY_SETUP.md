# Telegram gallery setup

The Content Hub reads photos from Vercel Blob. The Telegram bot publishes and removes them through a Vercel Function. The bot only processes private messages from `TELEGRAM_OWNER_ID`.

1. In Telegram, talk to **@BotFather**, send `/newbot`, and save the token it gives you. Keep it private.
2. Get your numeric Telegram user ID from **@userinfobot** or another trusted method. Use your personal account ID, not the bot ID.
3. In your Vercel project, create a **Blob** store and connect it to this project. It supplies `BLOB_READ_WRITE_TOKEN`.
4. Add these server-side environment variables in Vercel for Production: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_OWNER_ID`, and `TELEGRAM_WEBHOOK_SECRET`. Make the webhook secret a random 32 to 64 character string. Do not prefix any of these names with `NEXT_PUBLIC_`.
5. Deploy the site with the new `api` functions and Blob dependency. Then set the webhook with `node scripts/set-telegram-webhook.mjs https://your-public-domain` from a local shell where the token and secret are set. The domain must use HTTPS. Re-run the command if the bot token, secret, or public domain changes.
6. Open the bot in Telegram and send `/start`. Send a photo to publish it. An optional caption becomes the photo title. Start the caption with `#Events`, `#Activities`, `#Partnerships`, `#Team`, or `#Community` to choose its gallery category; without a tag it uses Activities. Send `/list` to see photos and use the **Remove** buttons.

The gallery can be sorted newest or oldest and filtered by category. Changes may take about 30 seconds to appear because the public API is cached briefly. All uploaded images and metadata are public in Blob; keep sensitive photos out of the bot.
