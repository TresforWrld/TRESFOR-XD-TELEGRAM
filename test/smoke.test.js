'use strict';
const assert = require('assert');
const { makeBot, COMMANDS } = require('../lib/bot');

const sent = [];
const tg = {
  send: async (chatId, text, extra) => { sent.push({ chatId, text, extra }); return { message_id: sent.length }; },
  edit: async (chatId, id, text, extra) => { sent.push({ chatId, text, extra, edit: id }); },
  answerCallback: async () => {},
  tg: async (method, body) => {
    sent.push({ method, body });
    if (method === 'getChatMember') return { status: 'administrator' };
    if (method === 'getChatAdministrators') return [{ user: { first_name: 'Tresfor', username: 'tresfor' } }];
    if (method === 'getChat') return { title: 'Test Group' };
    if (method === 'getChatMemberCount') return 42;
    return true;
  },
};
const fakeFetch = async (url) => ({
  json: async () => {
    if (url.includes('geocoding')) return { results: [{ name: 'Lusaka', country: 'Zambia', latitude: -15.4, longitude: 28.3 }] };
    if (url.includes('forecast')) return { current: { temperature_2m: 28, relative_humidity_2m: 40, wind_speed_10m: 10 } };
    if (url.includes('tikwm')) return { data: { play: 'https://example.com/v.mp4', music: 'https://example.com/a.mp3', title: 'Test' } };
    if (url.includes('itunes')) return { results: [{ trackName: 'Song', artistName: 'Artist', collectionName: 'Album', artworkUrl100: 'https://x/100x100.jpg', previewUrl: 'https://x/p.m4a' }] };
    if (url.includes('lrclib')) return [{ trackName: 'Song', artistName: 'Artist', plainLyrics: 'la la' }];
    if (url.includes('dictionaryapi')) return [{ meanings: [{ definitions: [{ definition: 'a greeting' }] }] }];
    if (url.includes('mymemory')) return { responseData: { translatedText: 'bonjour' } };
    if (url.includes('oembed')) return { title: 'Video', author_name: 'Chan', thumbnail_url: 'https://x/t.jpg' };
    return {};
  },
});
const bot = makeBot({ tg, env: {}, fetchImpl: fakeFetch });
const msg = (text, extra = {}) => ({ message_id: 1, chat: { id: 99, type: 'private' }, from: { id: 7, first_name: 'Tresfor' }, text, ...extra });
const last = () => sent[sent.length - 1];

(async () => {
  assert.ok(COMMANDS.length >= 40, 'honest command count ' + COMMANDS.length);
  await bot.handleMessage(msg('/start'));
  assert.ok(last().text.includes('TRESFOR-XD') && last().extra.reply_markup.inline_keyboard.length >= 3, 'menu + buttons');
  await bot.handleCallback({ id: '1', data: 'sec:games', from: { first_name: 'T' }, message: { chat: { id: 99 }, message_id: 2 } });
  assert.ok(last().text.includes('/ttt'), 'section lists commands');
  await bot.handleMessage(msg('/ping')); assert.ok(/Pong/.test(last().text));
  await bot.handleMessage(msg('/ai hello')); assert.ok(/not configured/.test(last().text), 'AI honest without key');
  await bot.handleMessage(msg('/weather Lusaka')); assert.ok(/Lusaka/.test(last().text) && /28/.test(last().text));
  await bot.handleMessage(msg('/calc 12*8+5')); assert.ok(/101/.test(last().text));
  await bot.handleMessage(msg('/calc process.exit()')); assert.ok(/Usage/.test(last().text), 'calc safe');
  await bot.handleMessage(msg('/tt https://www.tiktok.com/@x/video/1'));
  assert.ok(sent.some((s) => s.method === 'sendVideo'), 'tiktok video sent');
  await bot.handleMessage(msg('/play shape of you'));
  assert.ok(sent.some((s) => s.method === 'sendAudio'), 'song preview sent');
  await bot.handleMessage(msg('/lyrics shape')); assert.ok(/la la/.test(last().text));
  await bot.handleMessage(msg('/translate fr hello')); assert.ok(/bonjour/.test(last().text));
  await bot.handleMessage(msg('/define hello')); assert.ok(/greeting/.test(last().text));
  await bot.handleMessage(msg('/ship a b')); assert.ok(/match/.test(last().text));
  // tic-tac-toe flow
  await bot.handleMessage(msg('/ttt'));
  await bot.handleCallback({ id: '2', data: 'ttt:4', from: { first_name: 'T' }, message: { chat: { id: 99 }, message_id: 3 } });
  assert.ok(/Your move|win|Draw/.test(last().text), 'ttt bot replied');
  // trivia
  await bot.handleMessage(msg('/trivia'));
  const cb = last().extra.reply_markup.inline_keyboard[0][0].callback_data;
  await bot.handleCallback({ id: '3', data: cb, from: { first_name: 'T' }, message: { chat: { id: 99 }, message_id: 4 } });
  assert.ok(/Correct|Wrong/.test(last().text));
  // hangman
  await bot.handleMessage(msg('/hangman'));
  await bot.handleMessage(msg('/guess a')); assert.ok(/🪢|win|lose/.test(last().text));
  // moderation in group
  const gmsg = (text) => ({ message_id: 5, chat: { id: -100, type: 'supergroup' }, from: { id: 7, first_name: 'Admin' }, text, reply_to_message: { from: { id: 8, first_name: 'Bad' } } });
  await bot.handleMessage(gmsg('/warn')); assert.ok(/Warning 1\/3/.test(last().text));
  await bot.handleMessage(gmsg('/mute 30')); assert.ok(/Muted/.test(last().text));
  await bot.handleMessage(gmsg('/antilink on')); assert.ok(/antilink/.test(last().text));
  await bot.handleMessage({ message_id: 6, chat: { id: -100, type: 'supergroup' }, from: { id: 8, first_name: 'Bad' }, text: 'join https://spam.example' });
  // admin check returns administrator in mock, so link from admin passes; just ensure no crash
  await bot.handleMessage(msg('/unknowncmd')); // silent, no crash
  console.log('ALL PASS —', COMMANDS.length, 'commands');
})().catch((e) => { console.error(e); process.exit(1); });
