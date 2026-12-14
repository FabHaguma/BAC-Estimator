import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative } from 'node:path'

// Include Vite's hashed bundles and all local images in the same offline release.
const offline = {
  name: 'mybac-offline',
  apply: 'build',
  async writeBundle({ dir }) {
    const worker = await readFile('src/sw.js', 'utf8')
    const hash = createHash('sha256').update(worker)
    const urls = []
    const files = await readdir(dir, { recursive: true, withFileTypes: true })
    for (const item of files) {
      if (!item.isFile() || item.name === 'sw.js') continue
      const path = join(item.parentPath, item.name)
      const url = '/' + relative(dir, path).replaceAll('\\', '/')
      urls.push(url)
      hash.update(url).update(await readFile(path))
    }
    const source = worker.replace('/* files */ null', JSON.stringify(urls))
      .replace('BUILD_ID', hash.digest('hex').slice(0, 16))
    await writeFile(join(dir, 'sw.js'), source)
  },
}

export default defineConfig({ plugins: [react(), offline] })
