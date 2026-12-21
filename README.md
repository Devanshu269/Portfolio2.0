<div align="center">
  
# 👾 DEVANSHU SHEKHAR : THE ARCADE PORTFOLIO 👾

*A Full-Stack Developer's Retro RPG Adventure*

[![Play Now](https://img.shields.io/badge/PLAY_NOW-LIVE_DEMO-FBC02D?style=for-the-badge&logo=react)](https://Devanshu269.github.io/Portfolio2.0)

</div>

## 📜 LORE & SYNOPSIS
Welcome to **Portfolio 2.0**, my personal website built like a retro pixel art game. It shows my work, projects and skills, and an AI dog called Jacki answers questions about me.

## ⚔️ QUEST LOG (FEATURES)
- **Jacki, the AI dog:** Ask him anything about my work. He answers from a fixed set of facts, and says so when he doesn't know.
- **Pick a Class:** Warrior, Mage or Rogue changes the colors of the whole site.
- **Rooftop at Night:** Every screen sits in front of the same pixel city, with twinkling stars and windows that switch on and off.
- **Cartridge Loading Screen:** A cartridge slides into a console and the TV switches on. You can skip it, and it stays off for visitors who prefer reduced motion.
- **Arcade Certificates:** Each certificate is an arcade machine you can open.
- **Postcard Contact Form:** Write a message on a pixel postcard and send it straight to my inbox.
- **Game Cursor and Sounds:** A pixel arrow that turns into a tapping hand over anything clickable, and optional retro sounds (off by default).

## 🎒 INVENTORY (TECH STACK)
- **Front end:** React 19 + Vite
- **Styling:** Plain CSS with CSS variables, and stepped CSS animations like old sprites
- **AI chat:** Cloudflare Workers + Workers AI (Gemma)
- **Contact form:** EmailJS ([setup guide](EMAILJS_SETUP.md))
- **Hosting:** GitHub Pages

## 🎮 START A NEW GAME (LOCAL SETUP)

**1. Clone the cartridge:**
```bash
git clone https://github.com/Devanshu269/Portfolio2.0.git
cd Portfolio2.0
```

**2. Insert the disc and install assets:**
```bash
npm install
```

**3. Press Start:**
```bash
npm run dev
```

## 🚀 SAVING TO MEMORY CARD (DEPLOYMENT)
[GitHub Actions](.github/workflows/deploy-branches.yml) builds and publishes the site on every push:

| Branch | Address |
|---|---|
| `main` | [devanshu269.github.io/Portfolio2.0](https://devanshu269.github.io/Portfolio2.0/) |
| `gamin-anime-version` (preview) | [devanshu269.github.io/Portfolio2.0/gamin-anime-version](https://devanshu269.github.io/Portfolio2.0/gamin-anime-version/) |

## 🐶 FEEDING JACKI (THE AI CHAT)
Jacki runs in the cloud, as a Cloudflare Worker in the [`worker`](worker) folder. **Pushing to GitHub does not update him.**

When the site's content changes:

1. Update [`worker/facts.js`](worker/facts.js) too. It is everything he knows, and visitors can read it, so keep private details out.
2. Send it to Cloudflare:
```bash
npx wrangler deploy --config worker/wrangler.jsonc
```

If it says you are not logged in, run `npx wrangler login` first. If the AI is down or over its free daily limit, the question box is locked for 5 minutes with a "Jacki is down" message. The suggested questions keep working, because their answers are in [`answers.js`](src/components/AskMe/answers.js), so keep those up to date as well.

Questions Jacki can't answer are saved in a Cloudflare D1 database for 90 days: only the text and the day, never who asked. Read them to see what `facts.js` is missing:
```bash
npx wrangler d1 execute portfolio-chat --remote --config worker/wrangler.jsonc --command "SELECT asked_on, question FROM unanswered ORDER BY asked_on DESC"
```

The same database counts how often each screen and the resume are opened per day, with nothing about the visitor. To see the last 30 days:
```bash
npx wrangler d1 execute portfolio-chat --remote --config worker/wrangler.jsonc --command "SELECT name, SUM(total) AS opened FROM counts WHERE day > date('now', '-30 days') GROUP BY name ORDER BY opened DESC"
```

To run the chat tests:
```bash
node --test worker/*.test.js src/components/AskMe/*.test.js
```

---
<div align="center">
  <i>"It's dangerous to code alone! Take this."</i><br><br>
  <b>© 2026 DEVANSHU SHEKHAR | LEVEL CLEARED</b>
</div>
