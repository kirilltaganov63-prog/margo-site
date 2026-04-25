Фабрика мебели «Марго» — готовый сайт

Файлы:
- index.html
- style.css
- script.js
- robots.txt
- sitemap.xml

Форма заявки:
В script.js указан placeholder endpoint: /api/lead
На хостинге нужно создать обработчик POST /api/lead, который принимает JSON:
{ phone, source, page, createdAt }
и отправляет заявку в Telegram/почту/CRM. Секретные токены нельзя хранить в index.html или script.js.

SEO:
В index.html добавлены title, description, keywords, canonical, Open Graph/Twitter изображения 1200x630 и 1080x1080.
Перед публикацией замените https://margo-furniture.ru/ на ваш реальный домен в index.html, robots.txt и sitemap.xml.

Публикация:
Загрузите все файлы в корень сайта на хостинге, Netlify, Vercel или Timeweb.
