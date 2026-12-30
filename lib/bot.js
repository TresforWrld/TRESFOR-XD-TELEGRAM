'use strict';
/* TRESFOR-XD — Telegram version.
 * Portable core of the WhatsApp bot: menu, AI, downloaders, music, fun,
 * games, tools and group moderation. WhatsApp-only features (status,
 * antidelete, view-once, VCF, channel auto-react, pairing) do not exist
 * on Telegram and are not faked here. No dependencies: Node 18+ fetch. */
const { esc } = require('./telegram');

const FOOTER = '\n\n&gt; <i>© ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴛʀᴇꜱꜰᴏʀ-xᴅ</i>';
const pick = (a) => a[Math.floor(Math.random() * a.length)];

const SECTIONS = {
  ai: ['🤖 AI', ['ai', 'chat', 'transcribe', 'tts', 'translate', 'define']],
  download: ['⬇️ Downloaders', ['tt', 'tiktok', 'play', 'song', 'lyrics', 'apk', 'anime', 'yt']],
  fun: ['🎉 Fun', ['joke', 'fact', 'quote', 'meme', 'waifu', 'cat', 'dog', 'wallpaper', 'compliment', 'ship', '8ball', 'truth', 'dare']],
  games: ['🎮 Games', ['ttt', 'trivia', 'dice', 'coin', 'hangman']],
  tools: ['🛠️ Tools', ['weather', 'qr', 'calc', 'ping', 'alive', 'owner', 'info', 'menu']],
  group: ['👥 Group', ['kick', 'ban', 'unban', 'mute', 'unmute', 'warn', 'warnings', 'pin', 'unpin', 'antilink', 'welcome', 'admins', 'groupinfo']],
};
const COMMANDS = [...new Set(Object.values(SECTIONS).flatMap((s) => s[1]))];
const HELP = {
  ai: '/ai <question> — ask AI', chat: '/chat <message> — chat with AI',
  transcribe: 'Reply /transcribe to a voice note', tts: '/tts <text> — voice note',
  translate: '/translate <lang> <text> e.g. /translate fr hello',
  define: '/define <word>', tt: '/tt <tiktok link>', tiktok: '/tiktok <link>',
  play: '/play <song> — preview + info', song: '/song <name>', lyrics: '/lyrics <song>',
  apk: '/apk <app> — ANICADE APK Store', anime: '/anime — Anime Anicade',
  yt: '/yt <youtube link> — video info', joke: '/joke', fact: '/fact', quote: '/quote',
  meme: '/meme', waifu: '/waifu', cat: '/cat', dog: '/dog', wallpaper: '/wallpaper',
  compliment: '/compliment', ship: '/ship name1 name2', '8ball': '/8ball <question>',
  truth: '/truth', dare: '/dare', ttt: '/ttt — tic-tac-toe vs bot (tap buttons)',
  trivia: '/trivia', dice: '/dice', coin: '/coin', hangman: '/hangman, guess with /guess <letter>',
  weather: '/weather <city>', qr: '/qr <text>', calc: '/calc 12*8+5',
  ping: '/ping', alive: '/alive', owner: '/owner', info: '/info', menu: '/menu',
  kick: 'Reply /kick (admin)', ban: 'Reply /ban (admin)', unban: 'Reply /unban (admin)',
  mute: 'Reply /mute [minutes] (admin)', unmute: 'Reply /unmute (admin)',
  warn: 'Reply /warn (admin, 3 = kick)', warnings: 'Reply /warnings',
  pin: 'Reply /pin (admin)', unpin: '/unpin (admin)', antilink: '/antilink on|off (admin)',
  welcome: '/welcome on|off (admin)', admins: '/admins', groupinfo: '/groupinfo',
};

const JOKES = ['Why do programmers prefer dark mode? Because light attracts bugs.', 'I told my computer I needed a break. Now it will not stop sending KitKat ads.', 'Why did the developer go broke? He used up all his cache.', 'There are only 10 types of people: those who understand binary and those who do not.'];
const FACTS = ['Honey never spoils — 3,000-year-old honey found in Egyptian tombs is still edible.', 'Octopuses have three hearts.', 'Zambia is home to Victoria Falls, one of the largest waterfalls in the world.', 'Bananas are berries, but strawberries are not.'];
const QUOTES = ['"The best way to predict the future is to build it."', '"Simplicity is the soul of efficiency."', '"Whether you think you can or you think you cannot, you are right." — Henry Ford'];
const COMPLIMENTS = ['You have great taste — you are using TRESFOR-XD. 🔥', 'Your energy today is unmatched. Keep going!', 'Smart, sharp and unstoppable. That is you.'];
const TRUTHS = ['What is the most embarrassing song on your playlist?', 'What is a secret talent nobody knows about?', 'What was your worst haircut ever?'];
const DARES = ['Send a voice note singing your favourite song chorus.', 'Change your profile picture to a funny face for 1 hour.', 'Text a friend "I know what you did" and screenshot the reply.'];
const BALL = ['Yes, definitely. ✅', 'No. ❌', 'Ask again later. 🤔', 'Signs point to yes. 🔥', 'Very doubtful. 😅', 'It is certain. 💯'];
const TRIVIA = [
  ['What is the capital of Zambia?', ['Lusaka', 'Ndola', 'Kitwe', 'Livingstone'], 0],
  ['How many continents are there?', ['5', '6', '7', '8'], 2],
  ['What does CPU stand for?', ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Core Processing Utility'], 0],
  ['Which planet is the Red Planet?', ['Venus', 'Mars', 'Jupiter', 'Mercury'], 1],
];
const HANGMAN_WORDS = ['anicade', 'zambia', 'telegram', 'whatsapp', 'computer', 'victoria'];

function menuText(name) {
  return `╭─「 <b>TRESFOR-XD</b> 」\n│ Owner: Tresfor Wrld\n│ Commands: ${COMMANDS.length}\n│ Mode: Public\n│ Version: 1.0.0 (Telegram)\n│ Powered: ANICADE™ TECH\n╰────────────\nHi ${esc(name || 'there')} 👋 Tap a section:` + FOOTER;
}
function menuKeyboard() {
  const rows = Object.entries(SECTIONS).map(([k, [label]]) => [{ text: label, callback_data: `sec:${k}` }]);
  const paired = [];
  for (let i = 0; i < rows.length; i += 2) paired.push([...rows[i], ...(rows[i + 1] || [])]);
  return { inline_keyboard: paired };
}
function sectionText(key) {
  const [label, cmds] = SECTIONS[key];
  return `<b>${label}</b>\n\n` + cmds.map((c) => `• <b>/${c}</b> — ${esc((HELP[c] || '').replace(/^\/\S+\s*/, ''))}`).join('\n') + FOOTER;
}

function makeBot({ tg, env = process.env, fetchImpl } = {}) {
  const doFetch = fetchImpl || fetch;
  const started = Date.now();
  const warns = new Map();      // chatId:userId -> count
  const settings = new Map();   // chatId -> {antilink, welcome}
  const games = new Map();      // chatId -> ttt/hangman state
  const cfg = (id) => { if (!settings.has(id)) settings.set(id, { antilink: false, welcome: true }); return settings.get(id); };
  const reply = (msg, text, extra) => tg.send(msg.chat.id, text, { reply_to_message_id: msg.message_id, ...(extra || {}) });

  async function aiAnswer(prompt) {
    const groq = env.GROQ_API_KEY, openai = env.OPENAI_API_KEY;
    if (!groq && !openai) return null;
    const url = groq ? 'https://api.groq.com/openai/v1/chat/completions' : 'https://api.openai.com/v1/chat/completions';
    const r = await doFetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${groq || openai}` },
      body: JSON.stringify({ model: groq ? 'llama-3.3-70b-versatile' : 'gpt-4o-mini', messages: [{ role: 'system', content: 'You are TRESFOR-XD, a helpful assistant by ANICADE TECH. Answer briefly and clearly.' }, { role: 'user', content: prompt }] }),
    });
    const j = await r.json().catch(() => ({}));
    return j.choices?.[0]?.message?.content || null;
  }

  async function isAdmin(chatId, userId) {
    try { const m = await tg.tg('getChatMember', { chat_id: chatId, user_id: userId }); return ['creator', 'administrator'].includes(m.status); }
    catch { return false; }
  }
  async function guardAdmin(msg) {
    if (msg.chat.type === 'private') { await reply(msg, '👥 That command works in groups.'); return false; }
    if (!(await isAdmin(msg.chat.id, msg.from.id))) { await reply(msg, '⛔ Admins only.'); return false; }
    return true;
  }
  const target = (msg) => msg.reply_to_message?.from;

  // --- tic-tac-toe vs bot ---
  const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const winner = (b) => { for (const l of LINES) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[1]] === b[l[2]]) return b[l[0]]; return b.every(Boolean) ? 'draw' : null; };
  function botMove(b) {
    for (const mark of ['O', 'X']) for (let i = 0; i < 9; i++) if (!b[i]) { b[i] = mark; if (winner(b) === mark) return; b[i] = ''; }
    const free = b.map((v, i) => (v ? null : i)).filter((v) => v !== null);
    if (free.length) b[pick(free)] = 'O';
  }
  const tttKeyboard = (b) => ({ inline_keyboard: [0, 1, 2].map((r) => [0, 1, 2].map((c) => { const i = r * 3 + c; return { text: b[i] === 'X' ? '❌' : b[i] === 'O' ? '⭕' : '·', callback_data: `ttt:${i}` }; })) });

  async function handleCallback(cb) {
    const chatId = cb.message.chat.id, data = cb.data || '';
    if (data.startsWith('sec:')) {
      await tg.answerCallback(cb.id);
      await tg.edit(chatId, cb.message.message_id, sectionText(data.slice(4)), { reply_markup: { inline_keyboard: [[{ text: '⬅️ Menu', callback_data: 'menu' }]] } });
    } else if (data === 'menu') {
      await tg.answerCallback(cb.id);
      await tg.edit(chatId, cb.message.message_id, menuText(cb.from.first_name), { reply_markup: menuKeyboard() });
    } else if (data.startsWith('ttt:')) {
      const g = games.get(chatId);
      if (!g || g.type !== 'ttt' || g.over) return tg.answerCallback(cb.id, 'Start with /ttt');
      const i = Number(data.slice(4));
      if (g.board[i]) return tg.answerCallback(cb.id, 'Taken!');
      g.board[i] = 'X';
      let w = winner(g.board);
      if (!w) { botMove(g.board); w = winner(g.board); }
      await tg.answerCallback(cb.id);
      const text = w ? (w === 'draw' ? '🤝 Draw! /ttt to play again.' : w === 'X' ? '🎉 You win! /ttt again?' : '🤖 Bot wins! /ttt again?') : '❌ Your move:';
      if (w) g.over = true;
      await tg.edit(chatId, cb.message.message_id, `<b>Tic-Tac-Toe</b> ❌ vs ⭕\n${text}`, { reply_markup: tttKeyboard(g.board) });
    } else if (data.startsWith('trivia:')) {
      const g = games.get(chatId);
      if (!g || g.type !== 'trivia') return tg.answerCallback(cb.id, 'Start with /trivia');
      const [, qi, ai] = data.split(':').map(Number);
      const ok = TRIVIA[qi][2] === ai;
      await tg.answerCallback(cb.id, ok ? '✅ Correct!' : '❌ Wrong');
      await tg.edit(chatId, cb.message.message_id, `${ok ? '✅ Correct!' : `❌ Wrong. Answer: <b>${esc(TRIVIA[qi][1][TRIVIA[qi][2]])}</b>`}\n/trivia for another.`);
      games.delete(chatId);
    }
  }

  async function handleMessage(msg) {
    if (!msg || !msg.chat) return;
    // welcome + antilink (group guards)
    if (msg.new_chat_members?.length && cfg(msg.chat.id).welcome) {
      for (const u of msg.new_chat_members) if (!u.is_bot) await tg.send(msg.chat.id, `👋 Welcome <b>${esc(u.first_name)}</b>! Type /menu to see what I can do.` + FOOTER);
      return;
    }
    const text = (msg.text || msg.caption || '').trim();
    if (cfg(msg.chat.id).antilink && msg.chat.type !== 'private' && /(https?:\/\/|t\.me\/|www\.)/i.test(text) && !text.startsWith('/')) {
      if (!(await isAdmin(msg.chat.id, msg.from.id))) {
        await tg.tg('deleteMessage', { chat_id: msg.chat.id, message_id: msg.message_id }).catch(() => {});
        await tg.send(msg.chat.id, `🚫 Links are not allowed here, ${esc(msg.from.first_name)}.`);
        return;
      }
    }
    if (!text.startsWith('/')) return;
    const [rawCmd, ...rest] = text.split(/\s+/);
    const cmd = rawCmd.slice(1).split('@')[0].toLowerCase();
    const arg = rest.join(' ').trim();
    const chatId = msg.chat.id;

    switch (cmd) {
      case 'start': case 'menu': case 'help':
        return tg.send(chatId, menuText(msg.from.first_name), { reply_markup: menuKeyboard() });
      case 'ping': return reply(msg, `🏓 Pong! Uptime ${Math.floor((Date.now() - started) / 1000)}s` + FOOTER);
      case 'alive': return reply(msg, '✅ TRESFOR-XD is alive on Telegram.' + FOOTER);
      case 'owner': return reply(msg, '👑 Owner: <b>Tresfor Wrld</b>\nPowered by ANICADE™ TECH — anicadetech.xyz' + FOOTER);
      case 'info': return reply(msg, `<b>TRESFOR-XD (Telegram)</b>\nCommands: ${COMMANDS.length}\nVersion: 1.0.0\nWhatsApp version + linking: @ANICADEBotsBot\nSite: anicadetech.xyz` + FOOTER);
      case 'joke': return reply(msg, '😂 ' + pick(JOKES));
      case 'fact': return reply(msg, '🧠 ' + pick(FACTS));
      case 'quote': return reply(msg, '💬 ' + pick(QUOTES));
      case 'compliment': return reply(msg, '✨ ' + pick(COMPLIMENTS));
      case 'truth': return reply(msg, '🤫 Truth: ' + pick(TRUTHS));
      case 'dare': return reply(msg, '🔥 Dare: ' + pick(DARES));
      case '8ball': return reply(msg, arg ? '🎱 ' + pick(BALL) : 'Usage: /8ball <question>');
      case 'dice': return reply(msg, `🎲 You rolled <b>${1 + Math.floor(Math.random() * 6)}</b>`);
      case 'coin': return reply(msg, `🪙 <b>${Math.random() < 0.5 ? 'Heads' : 'Tails'}</b>`);
      case 'ship': {
        const [a, b] = rest; if (!a || !b) return reply(msg, 'Usage: /ship name1 name2');
        return reply(msg, `❤️ ${esc(a)} + ${esc(b)} = <b>${Math.floor(Math.random() * 101)}%</b> match`);
      }
      case 'ai': case 'chat': {
        if (!arg) return reply(msg, `Usage: /${cmd} <question>`);
        const ans = await aiAnswer(arg).catch(() => null);
        return reply(msg, ans ? '🤖 ' + esc(ans) + FOOTER : '🤖 AI is not configured on this deployment yet. Owner: set GROQ_API_KEY (free) or OPENAI_API_KEY and restart.');
      }
      case 'transcribe': {
        const voice = msg.reply_to_message?.voice || msg.reply_to_message?.audio;
        if (!voice) return reply(msg, 'Reply /transcribe to a voice note.');
        if (!env.GROQ_API_KEY && !env.OPENAI_API_KEY) return reply(msg, '🎙️ Transcription needs GROQ_API_KEY (free) or OPENAI_API_KEY on the host.');
        try {
          const f = await tg.tg('getFile', { file_id: voice.file_id });
          const audio = await (await doFetch(`https://api.telegram.org/file/bot${env.TELEGRAM_BOT_TOKEN}/${f.file_path}`)).arrayBuffer();
          const form = new FormData();
          form.append('file', new Blob([audio]), 'voice.ogg');
          form.append('model', env.GROQ_API_KEY ? 'whisper-large-v3-turbo' : 'whisper-1');
          const r = await doFetch(env.GROQ_API_KEY ? 'https://api.groq.com/openai/v1/audio/transcriptions' : 'https://api.openai.com/v1/audio/transcriptions',
            { method: 'POST', headers: { authorization: `Bearer ${env.GROQ_API_KEY || env.OPENAI_API_KEY}` }, body: form });
          const j = await r.json().catch(() => ({}));
          return reply(msg, j.text ? '🎙️ ' + esc(j.text) + FOOTER : '🎙️ Transcription failed, try again.');
        } catch { return reply(msg, '🎙️ Transcription failed, try again.'); }
      }
      case 'tts': {
        if (!arg) return reply(msg, 'Usage: /tts <text>');
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=${encodeURIComponent(arg.slice(0, 200))}`;
        return tg.tg('sendVoice', { chat_id: chatId, voice: url, reply_to_message_id: msg.message_id }).catch(() => reply(msg, '🔊 TTS failed, try shorter text.'));
      }
      case 'translate': {
        const [lang, ...words] = rest;
        if (!lang || !words.length) return reply(msg, 'Usage: /translate <lang> <text> e.g. /translate fr hello');
        try {
          const r = await doFetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(words.join(' '))}&langpair=autodetect|${encodeURIComponent(lang)}`);
          const j = await r.json();
          const out = j.responseData?.translatedText;
          return reply(msg, out && !/MYMEMORY WARNING/i.test(out) ? `🌍 ${esc(out)}` : '🌍 Translation service is at its free limit right now, try again later.');
        } catch { return reply(msg, '🌍 Translation failed, try again.'); }
      }
      case 'define': {
        if (!arg) return reply(msg, 'Usage: /define <word>');
        try {
          const j = await (await doFetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(arg.split(' ')[0])}`)).json();
          const d = j?.[0]?.meanings?.[0]?.definitions?.[0]?.definition;
          return reply(msg, d ? `📖 <b>${esc(arg)}</b>: ${esc(d)}` : '📖 No definition found.');
        } catch { return reply(msg, '📖 Lookup failed.'); }
      }
      case 'weather': {
        if (!arg) return reply(msg, 'Usage: /weather <city>');
        try {
          const g = await (await doFetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(arg)}&count=1`)).json();
          const p = g.results?.[0]; if (!p) return reply(msg, '🌦️ City not found.');
          const w = await (await doFetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`)).json();
          const c = w.current;
          return reply(msg, `🌦️ <b>${esc(p.name)}, ${esc(p.country)}</b>\n🌡️ ${c.temperature_2m}°C\n💧 Humidity ${c.relative_humidity_2m}%\n💨 Wind ${c.wind_speed_10m} km/h` + FOOTER);
        } catch { return reply(msg, '🌦️ Weather lookup failed.'); }
      }
      case 'qr': {
        if (!arg) return reply(msg, 'Usage: /qr <text>');
        return tg.tg('sendPhoto', { chat_id: chatId, photo: `https://api.qrserver.com/v1/create-qr-code/?size=512x512&data=${encodeURIComponent(arg)}`, caption: '📷 QR code' }).catch(() => reply(msg, 'QR failed.'));
      }
      case 'calc': {
        if (!/^[\d\s+\-*/().%]+$/.test(arg)) return reply(msg, 'Usage: /calc 12*8+5');
        try { const v = Function(`"use strict";return(${arg})`)(); return reply(msg, `🧮 ${esc(arg)} = <b>${v}</b>`); }
        catch { return reply(msg, '🧮 Invalid expression.'); }
      }
      case 'tt': case 'tiktok': {
        if (!/tiktok\.com/i.test(arg)) return reply(msg, `Usage: /${cmd} <tiktok link>`);
        try {
          const r = await doFetch('https://www.tikwm.com/api/', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: `url=${encodeURIComponent(arg)}` });
          const j = await r.json(); const d = j.data;
          if (!d?.play) return reply(msg, '⬇️ Could not fetch that TikTok. Check the link.');
          await tg.tg('sendVideo', { chat_id: chatId, video: d.play, caption: `🎵 ${esc(d.title || 'TikTok')}\ndownloaded by tresfor-xd` });
          if (d.music) await tg.tg('sendAudio', { chat_id: chatId, audio: d.music, title: d.title || 'TikTok audio' }).catch(() => {});
          return;
        } catch { return reply(msg, '⬇️ TikTok download failed, try again.'); }
      }
      case 'play': case 'song': {
        if (!arg) return reply(msg, `Usage: /${cmd} <song name>`);
        try {
          const j = await (await doFetch(`https://itunes.apple.com/search?term=${encodeURIComponent(arg)}&media=music&limit=1`)).json();
          const s = j.results?.[0]; if (!s) return reply(msg, '🎵 Song not found.');
          await tg.tg('sendPhoto', { chat_id: chatId, photo: s.artworkUrl100.replace('100x100', '600x600'), caption: `🎵 <b>${esc(s.trackName)}</b> — ${esc(s.artistName)}\nAlbum: ${esc(s.collectionName)}\n<i>30s official preview below. Full song: /lyrics ${esc(arg)}</i>` }).catch(() => {});
          return tg.tg('sendAudio', { chat_id: chatId, audio: s.previewUrl, title: s.trackName, performer: s.artistName }).catch(() => reply(msg, '🎵 Preview unavailable.'));
        } catch { return reply(msg, '🎵 Search failed.'); }
      }
      case 'lyrics': {
        if (!arg) return reply(msg, 'Usage: /lyrics <song>');
        try {
          const j = await (await doFetch(`https://lrclib.net/api/search?q=${encodeURIComponent(arg)}`)).json();
          const s = j?.[0]; if (!s?.plainLyrics) return reply(msg, '🎤 Lyrics not found.');
          return reply(msg, `🎤 <b>${esc(s.trackName)}</b> — ${esc(s.artistName)}\n\n${esc(s.plainLyrics.slice(0, 3500))}`);
        } catch { return reply(msg, '🎤 Lyrics lookup failed.'); }
      }
      case 'yt': case 'video': {
        if (!/(youtube\.com|youtu\.be)/i.test(arg)) return reply(msg, 'Usage: /yt <youtube link>');
        try {
          const j = await (await doFetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(arg)}&format=json`)).json();
          return tg.tg('sendPhoto', { chat_id: chatId, photo: j.thumbnail_url, caption: `▶️ <b>${esc(j.title)}</b>\nBy ${esc(j.author_name)}\n${esc(arg)}\n<i>Full YouTube downloads need a downloader service key; info only for now.</i>` });
        } catch { return reply(msg, '▶️ Could not read that YouTube link.'); }
      }
      case 'apk': return reply(msg, `📱 ANICADE APK Store${arg ? ` — search “${esc(arg)}”` : ''}:\nhttps://anicadetech.xyz/apk` + FOOTER);
      case 'anime': return reply(msg, '🍥 Anime Anicade — watch & download anime in HD:\nhttps://animeani.web.app' + FOOTER);
      case 'meme': case 'waifu': case 'cat': case 'dog': case 'wallpaper': {
        try {
          if (cmd === 'meme') { const j = await (await doFetch('https://meme-api.com/gimme')).json(); return tg.tg('sendPhoto', { chat_id: chatId, photo: j.url, caption: esc(j.title || '😂') }); }
          if (cmd === 'waifu') { const j = await (await doFetch('https://api.waifu.pics/sfw/waifu')).json(); return tg.tg('sendPhoto', { chat_id: chatId, photo: j.url, caption: '🌸' }); }
          if (cmd === 'cat') { const j = await (await doFetch('https://api.thecatapi.com/v1/images/search')).json(); return tg.tg('sendPhoto', { chat_id: chatId, photo: j[0].url, caption: '🐱' }); }
          if (cmd === 'dog') { const j = await (await doFetch('https://dog.ceo/api/breeds/image/random')).json(); return tg.tg('sendPhoto', { chat_id: chatId, photo: j.message, caption: '🐶' }); }
          return tg.tg('sendPhoto', { chat_id: chatId, photo: `https://picsum.photos/1080/1920?random=${Date.now()}`, caption: '🖼️ Wallpaper' });
        } catch { return reply(msg, '🖼️ Image fetch failed, try again.'); }
      }
      case 'ttt': case 'tictactoe': {
        games.set(chatId, { type: 'ttt', board: Array(9).fill(''), over: false });
        return tg.send(chatId, '<b>Tic-Tac-Toe</b> ❌ vs ⭕\nYou are ❌ — tap a square:', { reply_markup: tttKeyboard(Array(9).fill('')) });
      }
      case 'trivia': {
        const qi = Math.floor(Math.random() * TRIVIA.length);
        games.set(chatId, { type: 'trivia' });
        return tg.send(chatId, `🧠 <b>${esc(TRIVIA[qi][0])}</b>`, { reply_markup: { inline_keyboard: TRIVIA[qi][1].map((o, i) => [{ text: o, callback_data: `trivia:${qi}:${i}` }]) } });
      }
      case 'hangman': {
        const word = pick(HANGMAN_WORDS);
        games.set(chatId, { type: 'hangman', word, guessed: [], wrong: 0 });
        return reply(msg, `🪢 Hangman: ${'_ '.repeat(word.length)}\nGuess with /guess <letter> (6 wrong = lose)`);
      }
      case 'guess': {
        const g = games.get(chatId);
        if (!g || g.type !== 'hangman') return reply(msg, 'Start with /hangman');
        const letter = (arg[0] || '').toLowerCase();
        if (!/[a-z]/.test(letter)) return reply(msg, 'Usage: /guess <letter>');
        if (!g.guessed.includes(letter)) { g.guessed.push(letter); if (!g.word.includes(letter)) g.wrong++; }
        const shown = g.word.split('').map((c) => (g.guessed.includes(c) ? c : '_')).join(' ');
        if (!shown.includes('_')) { games.delete(chatId); return reply(msg, `🎉 You win! Word: <b>${g.word}</b>`); }
        if (g.wrong >= 6) { games.delete(chatId); return reply(msg, `💀 You lose. Word was <b>${g.word}</b>`); }
        return reply(msg, `🪢 ${shown}\nWrong: ${g.wrong}/6`);
      }
      // --- group moderation ---
      case 'kick': case 'ban': case 'unban': case 'mute': case 'unmute': case 'warn': case 'warnings': {
        if (!(await guardAdmin(msg))) return;
        const t = target(msg);
        if (!t) return reply(msg, `Reply to a user's message with /${cmd}.`);
        const name = esc(t.first_name);
        try {
          if (cmd === 'kick') { await tg.tg('banChatMember', { chat_id: chatId, user_id: t.id }); await tg.tg('unbanChatMember', { chat_id: chatId, user_id: t.id }); return reply(msg, `👢 Kicked ${name}.`); }
          if (cmd === 'ban') { await tg.tg('banChatMember', { chat_id: chatId, user_id: t.id }); return reply(msg, `🚫 Banned ${name}.`); }
          if (cmd === 'unban') { await tg.tg('unbanChatMember', { chat_id: chatId, user_id: t.id }); return reply(msg, `✅ Unbanned ${name}.`); }
          if (cmd === 'mute') { const mins = Number(rest[0]) || 60; await tg.tg('restrictChatMember', { chat_id: chatId, user_id: t.id, permissions: { can_send_messages: false }, until_date: Math.floor(Date.now() / 1000) + mins * 60 }); return reply(msg, `🔇 Muted ${name} for ${mins} min.`); }
          if (cmd === 'unmute') { await tg.tg('restrictChatMember', { chat_id: chatId, user_id: t.id, permissions: { can_send_messages: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true } }); return reply(msg, `🔊 Unmuted ${name}.`); }
          const key = `${chatId}:${t.id}`;
          if (cmd === 'warnings') return reply(msg, `⚠️ ${name} has ${warns.get(key) || 0}/3 warnings.`);
          const n = (warns.get(key) || 0) + 1; warns.set(key, n);
          if (n >= 3) { warns.delete(key); await tg.tg('banChatMember', { chat_id: chatId, user_id: t.id }); await tg.tg('unbanChatMember', { chat_id: chatId, user_id: t.id }); return reply(msg, `⚠️ ${name} reached 3 warnings — kicked.`); }
          return reply(msg, `⚠️ Warning ${n}/3 for ${name}.`);
        } catch (e) { return reply(msg, `⛔ Failed: ${esc(e.message)}. Make sure I am admin with ban/restrict rights.`); }
      }
      case 'pin': case 'unpin': {
        if (!(await guardAdmin(msg))) return;
        try {
          if (cmd === 'pin') { if (!msg.reply_to_message) return reply(msg, 'Reply /pin to a message.'); await tg.tg('pinChatMessage', { chat_id: chatId, message_id: msg.reply_to_message.message_id }); return reply(msg, '📌 Pinned.'); }
          await tg.tg('unpinChatMessage', { chat_id: chatId }); return reply(msg, '📌 Unpinned.');
        } catch (e) { return reply(msg, `⛔ Failed: ${esc(e.message)}`); }
      }
      case 'antilink': case 'welcome': {
        if (!(await guardAdmin(msg))) return;
        if (!['on', 'off'].includes(arg.toLowerCase())) return reply(msg, `Usage: /${cmd} on|off (now ${cfg(chatId)[cmd] ? 'on' : 'off'})`);
        cfg(chatId)[cmd] = arg.toLowerCase() === 'on';
        return reply(msg, `${cmd === 'antilink' ? '🚫' : '👋'} ${cmd} is now <b>${arg.toLowerCase()}</b>.`);
      }
      case 'admins': {
        try { const a = await tg.tg('getChatAdministrators', { chat_id: chatId }); return reply(msg, '👑 Admins:\n' + a.map((m) => `• ${esc(m.user.first_name)}${m.user.username ? ' @' + esc(m.user.username) : ''}`).join('\n')); }
        catch { return reply(msg, '👥 Groups only.'); }
      }
      case 'groupinfo': {
        try { const c = await tg.tg('getChat', { chat_id: chatId }); const n = await tg.tg('getChatMemberCount', { chat_id: chatId }).catch(() => '?'); return reply(msg, `👥 <b>${esc(c.title || 'Group')}</b>\nMembers: ${n}\nID: <code>${chatId}</code>`); }
        catch { return reply(msg, '👥 Groups only.'); }
      }
      default:
        if (COMMANDS.includes(cmd)) return reply(msg, HELP[cmd] || `/${cmd}`);
        return; // stay silent on unknown commands in groups
    }
  }

  return { handleMessage, handleCallback, COMMANDS, SECTIONS, menuText };
}
module.exports = { makeBot, COMMANDS, SECTIONS };
