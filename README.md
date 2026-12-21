<div align="center">
  
# 👾 DEVANSHU SHEKHAR : THE ARCADE PORTFOLIO 👾

*A Full-Stack Developer's Retro RPG Adventure*

[![Play Now](https://img.shields.io/badge/PLAY_NOW-LIVE_DEMO-FBC02D?style=for-the-badge&logo=react)](https://Devanshu269.github.io/Portfolio2.0)

</div>

## 📜 LORE & SYNOPSIS
Welcome to **Portfolio 2.0**, an interactive personal website built like a 16-bit retro arcade game infused with heavy RPG elements and anime aesthetics. Say goodbye to boring static pages and gear up for an immersive web experience designed to showcase my skills, projects, and love for gaming.

## ⚔️ QUEST LOG (FEATURES)
- **Dynamic RPG Themes:** Choose your class (Warrior, Mage, Rogue) to instantly shift the entire site's magic color palette!
- **The Konami Code (⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️ B A):** Input the classic cheat code on your keyboard to unlock "Hacker Mode" and hack the mainframe!
- **Postcard Contact Form:** Write a message on a pixel postcard and send it straight to the inbox.
- **Interactive Custom Cursor:** A pixel arrow that turns into a tapping hand over anything clickable.
- **Rooftop at Night:** Every page sits in front of the same pixel city, with twinkling stars and windows that switch on and off.
- **Jacki:** An AI dog that answers questions about Devanshu.

## 🎒 INVENTORY (TECH STACK)
- **Engine:** React 19 + Vite
- **Animation:** Stepped CSS animations, like old sprites
- **Magic Spells:** EmailJS (for casting messages straight to the inbox)
- **Styling:** Custom CSS + CSS Variables (Pure vanilla retro vibes, no bloat)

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
This project is equipped with an auto-deploy script to send it straight to GitHub Pages.

To upload your high score to production, simply cast:
```bash
npm run deploy
```
*Note: Make sure your `base` path in `vite.config.js` is correctly pointing to your repo name for GitHub pages.*

## 🐶 FEEDING JACKI (THE AI CHAT)
Jacki runs in the cloud, as a Cloudflare Worker in the [`worker`](worker) folder. **Pushing to GitHub does not update him.**

When the site's content changes:

1. Update [`worker/facts.js`](worker/facts.js) too. It is everything he knows, and visitors can read it, so keep private details out.
2. Send it to Cloudflare:
```bash
npx wrangler deploy --config worker/wrangler.jsonc
```

If it says you are not logged in, run `npx wrangler login` first. If the AI is down or over its free daily limit, the question box is locked for 5 minutes with a "Jacki is down" message. The suggested questions keep working, because their answers are in [`answers.js`](src/components/AskMe/answers.js), so keep those up to date as well.

To run the chat tests:
```bash
node --test worker/*.test.js src/components/AskMe/*.test.js
```

---
<div align="center">
  <i>"It's dangerous to code alone! Take this."</i><br><br>
  <b>© 2026 DEVANSHU SHEKHAR | LEVEL CLEARED</b>
</div>
