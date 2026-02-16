const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

app.get(['/:count/news/:category', '/yandex/:count/news/:category'], async (req, res) => {
  let { count, category } = req.params;

  count = parseInt(count, 10);
  if (isNaN(count) || count <= 0) {
    return res.status(400).send('<h1>Ошибка</h1><p>Количество должно быть положительным числом</p>');
  }

  const validCategories = ['business', 'economics', 'finances', 'politics', 'auto', 'economic'];
  category = category.toLowerCase();
  if (!validCategories.includes(category)) {
    return res.status(400).send('<h1>Ошибка</h1><p>Недопустимая категория</p>');
  }

  const rssUrl = `https://www.vedomosti.ru/rss/rubric/${category}`;
  const jsonApiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;

  try {
    const response = await axios.get(jsonApiUrl, { timeout: 8000 });
    const data = response.data;

    if (data.status !== 'ok') {
      throw new Error(data.message || 'rss2json вернул ошибку');
    }

    const items = data.items.slice(0, count);

    res.render('news', {
      title: `Последние ${count} новостей — ${category.charAt(0).toUpperCase() + category.slice(1)}`,
      items,
      count,
      category
    });

  } catch (error) {
    console.error(error.message);
    res.status(503).send(`
      <h1>Сервис временно недоступен</h1>
      <p>Не удалось получить новости. Попробуйте позже.</p>
      <small>${error.message.slice(0, 120)}</small>
    `);
  }
});

app.use((req, res) => {
  res.status(404).send('<h1>404</h1><p>Такого адреса нет. Пример: /10/news/politics</p>');
});

app.listen(port, () => {
  console.log(`Сервер запущен → http://localhost:${port}`);
  console.log('Примеры:');
  console.log('  http://localhost:3000/10/news/business');
  console.log('  http://localhost:3000/yandex/5/news/auto');
});