'use strict';
/* Run once after creating the bot: node setup.js
 * Registers the command list with BotFather/Telegram. */
const { makeTelegram } = require('./lib/telegram');
const { COMMANDS } = require('./lib/bot');
const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) { console.error('Set TELEGRAM_BOT_TOKEN first.'); process.exit(1); }
const DESCR = { start: 'Start / menu', menu: 'Command menu', ai: 'Ask AI', tt: 'TikTok downloader', play: 'Song search + preview', weather: 'Weather by city', ttt: 'Tic-tac-toe vs bot', trivia: 'Trivia game', joke: 'Random joke', meme: 'Random meme', ping: 'Ping', owner: 'Bot owner' };
(async () => {
  const tg = makeTelegram(token);
  const cmds = ['start', ...COMMANDS.filter((c) => DESCR[c] || c.length <= 12)].slice(0, 60)
    .map((c) => ({ command: c.replace(/[^a-z0-9_]/g, ''), description: DESCR[c] || c })).filter((c) => c.command);
  await tg.tg('setMyCommands', { commands: cmds });
  await tg.tg('setMyDescription', { description: 'TRESFOR-XD on Telegram — AI, downloaders, games, fun, tools and group moderation. Powered by ANICADE TECH.' });
  await tg.tg('setMyShortDescription', { short_description: 'AI • Downloaders • Games • Moderation — by ANICADE TECH' });
  console.log('Commands registered:', cmds.length);
})().catch((e) => { console.error(e.message); process.exit(1); });
