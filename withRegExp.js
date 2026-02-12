import { readFile } from './tools/loadHtml.js'

export default (text, wordLength) => {
  // предполагается, что text получен через document.querySelector('body').innerText
  const txtContent = readFile(text)
 
    return txtContent
  // .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '') // удаляем <script>
  // .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, '') // удаляем <style>
  .replaceAll('\\n', ' ') // !!!
  .split(/[^a-zA-Zа-яА-ЯёЁ0-9]+|[\s\n\r]+/) // разбиваем текст на массив слов
  .filter(word => word.length > wordLength)  // фильтруем по заданной длине слова
  .length // подсчитываем количество слов
}
