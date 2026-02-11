// import axios from 'axios'
const axios = require('axios');
const cheerio = require('cheerio');

const withCheerio = async (url, wordLength) => {
  let textBody = ''
  try {
    const res = await axios.get(url)
    textBody = res.data
  }
  catch (error) {
    console.error('Error fetching:', error)
    return []; // Return empty array on error to prevent crashes
  }
  if (!textBody) return []; // Handle empty body

  const $ = cheerio.load(textBody);

  // Удаляем элементы, текст которых не должен учитываться
  $('script, style, noscript, svg, header, footer').remove();

  // Получаем текст всего тела документа
  const text = $('body').text();

  // Регулярное выражение для поиска слов (буквы и цифры)
  // Поддерживает латиницу и кириллицу
  const words = text.split(/[^a-zA-Zа-яА-ЯёЁ0-9]+/).filter(Boolean);

  // Фильтруем слова длиной более wordLength
  return words.filter(word => word.length > wordLength);
}

withCheerio('https://a-parser.com/docs/parsers', 3).then(words => {
  console.log('Word count:', words.length);
}).catch(err => {
  console.error('Execution error:', err);
});
