'use strict';
const http = require('http');
const { makeTelegram } = require('./lib/telegram');
const { makeBot } = require('./lib/bot');
const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) { console.error('Set TELEGRAM_BOT_TOKEN (from @BotFather) and restart.'); process.exit(1); }
const tg = makeTelegram(token);
const bot = makeBot({ tg });
const port = process.env.PORT || 3000;
http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/plain' }); res.end('TRESFOR-XD Telegram alive'); }).listen(port, () => console.log('Health server on', port));
console.log('TRESFOR-XD Telegram polling…');
tg.poll(async (u) => {
  if (u.callback_query) return bot.handleCallback(u.callback_query);
  if (u.message) return bot.handleMessage(u.message);
});
