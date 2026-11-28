import { defineConfig } from 'vite'
import { resolve, relative, extname } from 'path'
import { globSync } from 'glob'

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        globSync('**/*.html', {
          ignore: ['node_modules/**', 'dist/**']
        }).map(file => [
          relative(process.cwd(), file.slice(0, -extname(file).length)),
          resolve(process.cwd(), file)
        ])
      )
    }
  }
})
