import fsp from 'fs/promises'
import fs from 'fs'
import path from 'path'
import process from 'process'

import axios from 'axios'

const getFilePath = filepath => path.resolve(process.cwd(), filepath)

const readFile = filepath => fs.readFileSync(getFilePath(filepath), 'utf-8')

const loadHtml = async (url) => {
  try {
    const res = await axios.get(url)
    await fsp.writeFile(getFilePath('data.html'), res.data)
  }
  catch (error) {
    console.error('Something went wrong:', error)
  }
}

export { loadHtml, readFile, getFilePath }