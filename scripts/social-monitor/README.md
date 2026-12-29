# Social Monitor (RSS + Gemini API + Discord)

Бесплатный монитор свежих постов с генерацией живых черновиков ответов (на языке поста + перевод на RU + пояснение шутки/контекста) и доставкой в приватный Discord-канал (ПК + Android).

## Быстрый запуск

1. Скопируй `.env.example` в `.env`:
   ```bash
   cp scripts/social-monitor/.env.example scripts/social-monitor/.env
   ```
2. Заполни 2 поля в `scripts/social-monitor/.env`:
   - `DISCORD_WEBHOOK_URL` — из настроек приватного сервера Discord (**Настройки → Интеграции → Вебхуки → Новый вебхук → Копировать URL**).
   - `GEMINI_API_KEY` — бесплатный ключ из [Google AI Studio](https://aistudio.google.com/apikey).
3. *(Опционально)* В `config.mjs`:
   - добавь свои RSS-ссылки из [Google Alerts](https://www.google.com/alerts) для `quora`, `linkedin`, `x`, `expat`, `wertpapier` и поставь `enabled: true`;
   - меняй уровень прогрева в `WARMUP_LEVELS`: `new` (0 ссылок) → `warming` (редко) → `trusted` (органично как источник).
4. Первый запуск (запомнит текущие посты, чтобы не заспамить старыми):
   ```bash
   node scripts/social-monitor/index.mjs
   ```
5. Добавь в `cron` на сервере (проверка каждые 15 минут):
   ```cron
   */15 * * * * cd /path/to/repo && node scripts/social-monitor/index.mjs >> /tmp/social-monitor.log 2>&1
   ```
