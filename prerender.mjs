// Runs after both builds: writes the page into dist/index.html, so it shows before React loads.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { html } from './node_modules/.prerender/prerender.js'

const missing = html.match(/\/assets\/[^"' ,]+/g)?.filter((file) => !existsSync(`dist${file}`))
if (!missing || missing.length) throw new Error(`Prerendered page points to files that aren't in dist: ${missing}`)

const page = readFileSync('dist/index.html', 'utf8')
const root = '<div id="root"></div>'
if (!page.includes(root)) throw new Error('No empty #root in dist/index.html')
writeFileSync('dist/index.html', page.replace(root, () => `<div id="root">${html}</div>`))
