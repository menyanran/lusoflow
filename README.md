# LusoFlow — 15–20 Minute Personalized Portuguese Micro-Learning

A zero-dependency, multilingual Portuguese learning web app tailored to each learner's native language, learning goal, and CEFR level (`A0`–`B1`).

## Features
- **6 Native Languages**: 简体中文, English, Español, 日本語, Français, 한국어 (100% localized UI, placement test, vocabulary, grammar, and reading translations).
- **5 Learning Goals**: Travel, Daily Life, Business, Study/Exams, Culture & Music.
- **8-Question Placement Test**: Assesses vocabulary, grammar, and reading (with BR/PT Web Speech audio) to place learners at `A0`, `A1`, `A2`, or `B1`.
- **18-Minute Study Plan**: 4 interactive modules — Core Vocabulary (5m), Grammar Micro-Lesson (5m), Interactive Guided Reading with tap-to-translate glossary (5m), and Sentence Builder Wrap-Up (3m).
- **Account Login & Progress Sync**:
  - Works immediately in **Local Account Mode** (register/sign in/switch accounts + JSON export/import backup).
  - Ready for **Supabase Cloud Sync** across devices via `js/supabase-config.js` and `supabase_schema.sql`.

## Run Locally
```bash
python3 -m http.server 8765
```
Then open `http://127.0.0.1:8765/` in your browser (or open `index.html` directly).

## Enable Cloud Multi-Device Sync (Supabase)
1. Create a free project at [Supabase](https://supabase.com/).
2. Run the SQL in `supabase_schema.sql` inside Supabase SQL Editor.
3. Paste your **Project URL** and **Anon Key** into `js/supabase-config.js` (or enter them directly in the app's Account modal under Cloud Sync settings).

## Backup & Develop Across Computers
Push this Git repository to GitHub (or Gitee):
```bash
git remote add origin <your-repo-url>
git push -u origin main
```
Enable **GitHub Pages** on the `main` branch to access your Portuguese study app from any device.
