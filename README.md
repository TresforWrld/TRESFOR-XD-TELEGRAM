# TRESFOR-XD — Telegram Version

![TRESFOR-XD](assets/profile.svg)

The Telegram version of **TRESFOR-XD**, by **ANICADE™ TECH** (Owner: Tresfor Wrld).
AI, downloaders, music, fun, games, tools and group moderation — 53 commands, tap-button menu, no dependencies (Node 18+).

## Commands

- **🤖 AI** — `/ai`, `/chat`, `/transcribe` (reply to voice note), `/tts`, `/translate`, `/define`
- **⬇️ Downloaders** — `/tt` TikTok video+audio, `/play` song preview+info, `/lyrics`, `/yt` video info, `/apk` ANICADE APK Store, `/anime`
- **🎉 Fun** — `/joke` `/fact` `/quote` `/meme` `/waifu` `/cat` `/dog` `/wallpaper` `/compliment` `/ship` `/8ball` `/truth` `/dare`
- **🎮 Games** — `/ttt` tic-tac-toe vs bot (tap buttons), `/trivia`, `/hangman` + `/guess`, `/dice`, `/coin`
- **🛠️ Tools** — `/weather`, `/qr`, `/calc`, `/ping`, `/alive`, `/owner`, `/info`, `/menu`
- **👥 Group** (admin) — `/kick` `/ban` `/unban` `/mute` `/unmute` `/warn` (3 = kick) `/warnings` `/pin` `/unpin` `/antilink on|off` `/welcome on|off` `/admins` `/groupinfo`

### Not portable from WhatsApp (not faked)
Status saver/react, antidelete, view-once, VCF export, channel auto-react/follow, WhatsApp pairing — these are WhatsApp-only. For linking the WhatsApp bots use **@ANICADEBotsBot**.

## Setup

1. **BotFather:** `/newbot` → name `TRESFOR-XD`, username e.g. `@TRESFORXD_bot`. Copy the token.
2. Set the profile picture: BotFather `/setuserpic` → upload `assets/profile.svg` (yellow TRESFOR-XD logo).
3. Deploy on **KataBump** (https://rl.katabump.fr/497e26 — no Render account needed):
   - Create a Node.js server, upload this repo / connect GitHub.
   - Env: `TELEGRAM_BOT_TOKEN=<token>` and optionally `GROQ_API_KEY=<free key>` for `/ai` + `/transcribe` (or `OPENAI_API_KEY`).
   - Start command: `npm start`
4. Run once: `TELEGRAM_BOT_TOKEN=<token> node setup.js` — registers the command list + descriptions.
5. Test: `/start` → tap sections → `/tt <tiktok link>`, `/ttt`, add to a group as admin and try `/antilink on`.

Long polling is used, so no public URL/webhook is needed. Health server listens on `$PORT`.

## Notes

- `/ai` and `/transcribe` need `GROQ_API_KEY` (free tier) or `OPENAI_API_KEY`; without one the bot says so honestly.
- `/play` sends the official 30-second preview (full-song downloads are not included).
- `/yt` returns video info/thumbnail; full YouTube downloading needs a downloader service key.
- Group moderation needs the bot to be **admin** with ban/restrict/pin rights.

© ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴛʀᴇꜱꜰᴏʀ-xᴅ • ANICADE TECH — anicadetech.xyz
