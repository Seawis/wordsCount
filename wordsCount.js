import * as cheerio from 'cheerio'
import { readFile } from './tools/loadHtml.js'

export default (htmlFile, wordLength) => {
  const $ = cheerio.load(readFile(htmlFile))

  // Удаляем элементы, текст которых не должен учитываться
  $('script, style, noscript, svg, header').remove() // footer

  // Используем разделитель (пробел), чтобы слова из разных блоков не слипались
  const text = $('body').find('*').contents()
    .map(function() {
    return (this.type === 'text') ? $(this).text() : ''
  })
    .get().join(' ')

  // Регулярное выражение для поиска слов (буквы и цифры)
  const words = text.split(/[^a-zA-Zа-яА-ЯёЁ0-9]+/)
  
  // Фильтруем слова длиной более 3 символов
    return words.filter(word => word.length > wordLength).length
}
