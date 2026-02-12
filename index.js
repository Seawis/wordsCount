import wordsCountFromTxt from './withRegExp.js'
import wordsCount from './wordsCount.js'
import diff from './tools/diff.js'
import parserNames from './parserNames.js'
// import { loadHtml } from './loadHtml.js'
// loadHtml('https://a-parser.com/')

const counter = wordsCount('words/data.html', 3)
const countTxt = wordsCountFromTxt('words/innerText.txt', 3)

const allParsers = parserNames('parsers/dataParsers.html', 'Название парсера')
console.log(allParsers)

console.log(`Количество слов:\n${counter} (axios > cheerio)\n${countTxt} (.querySelector('body').innerText)`)
console.log(`Погрешность: ${diff(counter, countTxt)} %`)
