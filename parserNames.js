import * as cheerio from 'cheerio'
import { readFile } from './tools/loadHtml.js'

export default (htmlFile, targetTitle) => {
  const $ = cheerio.load(readFile(htmlFile))

  const tables = $('table').filter((i, el) => {
    const headerText = $(el).find('th').first().text().trim()
    return headerText === targetTitle
    })
  
  const result = []
  
    tables.find('tr').each((ind, elem) => {
      const row = []

      $(elem).find('td').each((i, cell) => row.push($(cell).text().trim()))

    if (row.length > 0) {
      result.push(row);
    }
  })
  
  return result
}
